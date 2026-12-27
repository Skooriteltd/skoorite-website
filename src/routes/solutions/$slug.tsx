import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, PackageCheck, Users } from "lucide-react";
import { getService, services, whatsappLink } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { absoluteUrl, organizationId, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData ? `${loaderData.title} — Skoorite` : "Solutions — Skoorite",
      loaderData?.summary ?? "Skoorite solutions for automation, AI and custom software.",
      loaderData ? `/solutions/${loaderData.slug}` : "/solutions",
    ),
  component: ServicePage,
});

function ServicePage() {
  const service = Route.useLoaderData();
  const index = services.findIndex((item) => item.slug === service.slug);
  const related = [
    services[(index + 1) % services.length],
    services[(index + 2) % services.length],
  ];
  const serviceWhatsapp = whatsappLink(
    `Hello Skoorite. I would like to discuss ${service.title} for my project.`,
  );

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: absoluteUrl(`/solutions/${service.slug}`),
          provider: { "@id": organizationId },
          areaServed: ["Nigeria", "Africa", "International"],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Skoorite", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Solutions", item: absoluteUrl("/solutions") },
            { "@type": "ListItem", position: 3, name: service.title, item: absoluteUrl(`/solutions/${service.slug}`) },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <header className="relative overflow-hidden border-b border-line bg-paper">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker text-forest">
              <Link to="/solutions" className="hover:underline">
                Solutions
              </Link>
              <span className="px-2 text-line">/</span>
              {service.index}
            </p>
            <h1 className="display-lg mt-4 text-ink">{service.title}</h1>
            <p className="mt-4 font-display text-2xl leading-snug text-ink-soft">
              {service.headline}
            </p>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{service.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={serviceWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={btnSolid}
              >
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ service: service.slug }} className={btnGhost}>
                Send a project brief
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="card-shadow overflow-hidden rounded-3xl border border-line bg-ink">
              <img
                src={service.image.src}
                alt={service.image.alt}
                width={service.image.width}
                height={service.image.height}
                loading="eager"
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-line bg-paper-2/60">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-10 sm:px-8 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <Clock className="size-4 text-brass" />
              Typical timeline
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">{service.timeline}</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <Users className="size-4 text-brass" />
              Best suited for
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">{service.whoFor}</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <PackageCheck className="size-4 text-brass" />
              First deliverable
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">{service.firstDeliverable}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8" aria-labelledby="category-solutions">
        <div className="max-w-2xl">
          <p className="kicker text-forest">Specific solutions</p>
          <h2 id="category-solutions" className="display-md mt-3 text-ink">
            What falls under {service.title}
          </h2>
          <p className="mt-3 text-base leading-7 text-muted">
            Four focused solutions within this category. Open any one for details, or enquire directly.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {service.children.map((child) => (
            <article
              key={child.slug}
              className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-forest/30 sm:p-7"
            >
              <h3 className="font-display text-xl leading-snug text-ink">
                <Link
                  to="/solutions/$slug/$childSlug"
                  params={{ slug: service.slug, childSlug: child.slug }}
                  className="transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  {child.title}
                </Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{child.summary}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <Link
                  to="/solutions/$slug/$childSlug"
                  params={{ slug: service.slug, childSlug: child.slug }}
                  aria-label={`Explore ${child.title}`}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  Explore service
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  search={{ service: child.slug }}
                  aria-label={`Enquire about ${child.title}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-forest/25 px-4 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                >
                  Enquire
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-forest">How it works in practice</p>
            <h2 className="display-md mt-3 text-ink">What changes when this is built properly.</h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-muted">
              {service.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-forest/20 bg-paper-2 p-5">
              <p className="kicker text-forest">Expected outcome</p>
              <p className="mt-2 font-display text-xl text-ink">{service.outcome}</p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="kicker text-forest">Example transformations</p>
            {service.workflows.map((workflow, idx) => (
              <div
                key={workflow.before}
                className="rounded-3xl border border-line bg-card p-6"
              >
                <span className="font-display text-lg text-brass">0{idx + 1}</span>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-paper p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Before</p>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{workflow.before}</p>
                  </div>
                  <div className="rounded-2xl bg-paper-2 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-forest">With Skoorite</p>
                    <p className="mt-2 text-sm leading-6 text-ink">{workflow.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="kicker text-forest">Capabilities</p>
            <h2 className="mt-3 font-display text-2xl text-ink">What we build under this service</h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-soft">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-forest" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="kicker text-forest">Handover &amp; deliverables</p>
            <h2 className="mt-3 font-display text-2xl text-ink">What your team receives</h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-soft">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brass" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <p className="kicker text-forest">Common questions</p>
        <h2 className="display-md mt-3 text-ink">Questions about {service.nav.toLowerCase()}.</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {service.faqs.map((faq) => (
            <div key={faq.q} className="grid gap-3 py-6 lg:grid-cols-12">
              <dt className="font-display text-xl text-ink lg:col-span-5">{faq.q}</dt>
              <dd className="text-sm leading-7 text-muted lg:col-span-7">{faq.a}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Next step</p>
              <h2 className="display-md mt-3 text-paper">Ready to scope {service.nav.toLowerCase()}?</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Start a WhatsApp chat for a quick feasibility check, or send a structured brief and we will reply within
                one working day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={serviceWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={btnLight}
              >
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ service: service.slug }} className={btnLine}>
                Send a project brief
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-line pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl text-ink">Related services</h2>
            <Link to="/solutions" className="text-sm font-medium text-forest hover:underline">
              All six services
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/solutions/$slug"
                params={{ slug: item.slug }}
                className="group flex flex-col justify-between rounded-3xl border border-line bg-card p-6 transition-colors hover:border-forest/40"
              >
                <div>
                  <span className="font-display text-lg text-brass">{item.index}</span>
                  <h3 className="mt-2 font-display text-xl text-ink group-hover:text-forest">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                  Explore service
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
