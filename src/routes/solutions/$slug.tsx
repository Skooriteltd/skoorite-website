import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getService, products, services } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnSolid } from "@/components/site/buttons";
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
  const next = services[(index + 1) % services.length];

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
      <header className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
          <p className="kicker text-forest">
            <Link to="/solutions" className="hover:underline">
              Solutions
            </Link>
            <span className="px-2 text-line">/</span>
            {service.index}
          </p>
          <h1 className="display-lg mt-4 max-w-3xl text-ink">{service.title}</h1>
          <p className="mt-4 max-w-2xl font-display text-2xl leading-snug text-ink-soft sm:text-3xl">
            {service.headline}
          </p>
          <p className="mt-5 max-w-2xl text-lg text-muted">{service.lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" search={{ need: service.slug }} className={btnSolid}>
              {service.cta}
              <ArrowRight className="size-4" />
            </Link>
            <Link to="/approach" className={btnGhost}>
              See our approach &amp; engagement models
            </Link>
          </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line bg-paper-2">
              <img
                src={service.image.src}
                alt={service.image.alt}
                width={service.image.width}
                height={service.image.height}
                loading="eager"
                className="aspect-[16/9] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-3xl border border-line bg-card p-6">
            <p className="kicker text-forest">Who this is for</p>
            <p className="mt-3 text-ink-soft">{service.whoFor}</p>
            <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Typical first deliverable</p>
                <p className="mt-1 text-sm text-ink">{service.firstDeliverable}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Typical timeline</p>
                <p className="mt-1 text-sm text-ink">{service.timeline}</p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-muted">
                {paragraph}
              </p>
            ))}
            <p className="font-display text-2xl leading-snug text-ink">{service.outcome}</p>
          </section>

          <section>
            <p className="kicker text-forest">Example workflows</p>
            <h2 className="display-md mt-3 text-ink">Before and after</h2>
            <div className="mt-6 space-y-4">
              {service.workflows.map((wf, idx) => (
                <div key={wf.before} className="rounded-2xl border border-line bg-card p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brass">Workflow 0{idx + 1}</p>
                  <div className="mt-3 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">Before</p>
                      <p className="mt-1 text-sm text-muted">{wf.before}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-forest">After</p>
                      <p className="mt-1 text-sm text-ink">{wf.after}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {service.slug === "product-engineering" ? (
            <div className="border-t border-line pt-5">
              <p className="text-sm text-muted">Explore Skoorite products built with the same engineering</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {products.map((product) => (
                  <li key={product.slug}>
                    <Link to="/products/$slug" params={{ slug: product.slug }} className="font-medium text-forest">
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-line bg-card p-6">
            <p className="kicker text-brass">Where this helps</p>
            <ul className="mt-4 space-y-3">
              {service.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 border-t border-line pt-3 text-sm text-ink-soft first:border-t-0 first:pt-0"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-paper-2/60 p-6">
            <p className="kicker text-forest">What you receive</p>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-line pt-3 text-sm text-ink-soft first:border-t-0 first:pt-0"
                >
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="border-t border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <p className="kicker text-forest">Common questions</p>
          <h2 className="display-md mt-3 text-ink">About {service.nav.toLowerCase()}</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {service.faqs.map((item) => (
              <div key={item.q} className="grid gap-3 py-5 lg:grid-cols-12">
                <dt className="font-display text-xl text-ink lg:col-span-5">{item.q}</dt>
                <dd className="text-sm leading-6 text-muted lg:col-span-7">{item.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <Link to="/contact" search={{ need: service.slug }} className={btnSolid}>
              {service.cta}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {next ? (
        <div className="border-t border-line">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm text-muted">Next solution</p>
            <Link
              to="/solutions/$slug"
              params={{ slug: next.slug }}
              className="inline-flex items-center gap-2 font-display text-2xl text-ink hover:text-forest"
            >
              {next.index} {next.title}
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      ) : null}
    </article>
  );
}
