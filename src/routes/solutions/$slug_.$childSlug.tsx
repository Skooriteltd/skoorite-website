import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, Clock, Layers, MonitorSmartphone } from "lucide-react";
import { getChildService, whatsappLink } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { absoluteUrl, organizationId, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/solutions/$slug_/$childSlug")({
  loader: ({ params }) => {
    const match = getChildService(params.slug, params.childSlug);
    if (!match) throw notFound();
    return match;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.child.seoTitle ?? "Solutions — Skoorite",
      loaderData?.child.seoDescription ?? "Skoorite solutions for automation, AI and custom software.",
      loaderData
        ? `/solutions/${loaderData.category.slug}/${loaderData.child.slug}`
        : "/solutions",
    ),
  component: ChildServicePage,
});

function ChildServicePage() {
  const { category, child } = Route.useLoaderData();
  const siblings = category.children.filter((item) => item.slug !== child.slug);
  const path = `/solutions/${category.slug}/${child.slug}`;
  const childWhatsapp = whatsappLink(
    `Hello Skoorite. I would like to discuss ${child.title} for my project.`,
  );

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: child.title,
          serviceType: child.title,
          category: category.title,
          description: child.summary,
          url: absoluteUrl(path),
          provider: { "@id": organizationId },
          areaServed: ["Nigeria", "Africa", "International"],
          isRelatedTo: {
            "@type": "Service",
            name: category.title,
            url: absoluteUrl(`/solutions/${category.slug}`),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Solutions", item: absoluteUrl("/solutions") },
            {
              "@type": "ListItem",
              position: 2,
              name: category.title,
              item: absoluteUrl(`/solutions/${category.slug}`),
            },
            { "@type": "ListItem", position: 3, name: child.title, item: absoluteUrl(path) },
          ],
        }}
      />

      <header className="relative overflow-hidden border-b border-line bg-paper">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
              <li>
                <Link to="/solutions" className="font-medium text-forest hover:underline">
                  Solutions
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-line" />
              </li>
              <li>
                <Link
                  to="/solutions/$slug"
                  params={{ slug: category.slug }}
                  className="font-medium text-forest hover:underline"
                >
                  {category.title}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-line" />
              </li>
              <li aria-current="page" className="text-ink-soft">
                {child.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 max-w-3xl">
            <p className="kicker text-forest">{category.title}</p>
            <h1 className="display-lg mt-4 text-ink">{child.title}</h1>
            <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{child.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={childWhatsapp} target="_blank" rel="noopener noreferrer" className={btnSolid}>
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ service: child.slug }} className={btnGhost}>
                Send a project brief
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-line bg-paper-2/60" aria-label="Quick facts">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-10 sm:px-8 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <Layers className="size-4 text-brass" aria-hidden="true" />
              Category
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">
              <Link
                to="/solutions/$slug"
                params={{ slug: category.slug }}
                className="underline decoration-brass/60 underline-offset-4 hover:text-forest"
              >
                {category.title}
              </Link>
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <Clock className="size-4 text-brass" aria-hidden="true" />
              Typical timeline
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">{child.timeline}</p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest">
              <MonitorSmartphone className="size-4 text-brass" aria-hidden="true" />
              Delivery mode
            </div>
            <p className="mt-2 text-sm leading-6 text-ink">{child.deliveryMode}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <p className="kicker text-forest">The change</p>
          <h2 className="display-md mt-3 text-ink">From the current bottleneck to a working system.</h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">The problem today</p>
            <p className="mt-4 text-base leading-7 text-ink-soft">{child.problem}</p>
          </div>
          <div className="rounded-3xl border border-forest/20 bg-paper-2 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">The outcome with Skoorite</p>
            <p className="mt-4 text-base leading-7 text-ink">{child.outcome}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 lg:col-span-7">
            <p className="kicker text-forest">What you get</p>
            <h2 className="mt-3 font-display text-2xl text-ink">Key deliverables</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {child.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-2xl bg-paper p-4 text-sm leading-6 text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8 lg:col-span-5">
            <p className="kicker text-forest">Ideal fit</p>
            <h2 className="mt-3 font-display text-2xl text-ink">Who benefits most</h2>
            <p className="mt-5 text-base leading-7 text-ink-soft">{child.idealFor}</p>
            <div className="mt-auto pt-6">
              <Link
                to="/solutions/$slug"
                params={{ slug: category.slug }}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
              >
                See everything in {category.title}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <section className="rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Next step</p>
              <h2 className="display-md mt-3 text-paper">Ready to scope this solution?</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Start a WhatsApp chat for a quick feasibility check, or send a structured brief and we will reply
                within one working day.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={childWhatsapp} target="_blank" rel="noopener noreferrer" className={btnLight}>
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ service: child.slug }} className={btnLine}>
                Send a project brief
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-line pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl text-ink">Other solutions in {category.title}</h2>
            <Link
              to="/solutions/$slug"
              params={{ slug: category.slug }}
              className="text-sm font-medium text-forest hover:underline"
            >
              View category
            </Link>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {siblings.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/solutions/$slug/$childSlug"
                  params={{ slug: category.slug, childSlug: item.slug }}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-forest/40"
                >
                  <h3 className="font-display text-lg leading-snug text-ink group-hover:text-forest">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-forest">
                    Explore service
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
