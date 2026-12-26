import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  audiences,
  clientReferences,
  company,
  engagementModels,
  faqs,
  framework,
  industries,
  phoneTel,
  problems,
  products,
  services,
  steps,
  whatsappHref,
} from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";

export function HomePage() {
  const [focus, setFocus] = useState<string | null>(null);

  function jumpTo(slug: string) {
    setFocus(slug);
    document.getElementById(`service-${slug}`)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "nearest",
    });
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-7">
            <p className="kicker rise text-forest">{company.categories} · Lagos</p>
            <h1 className="display-xl rise mt-5 text-ink" style={{ animationDelay: "80ms" }}>
              Cut the manual work
              <span className="mt-1 block italic text-forest">that slows your business down.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-ink-soft" style={{ animationDelay: "160ms" }}>
              Skoorite designs and builds workflow automation, practical AI, and custom software for businesses and
              individuals in Lagos and beyond. Start with one process that costs you time, fix it, and hand it over so
              you can run it.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "220ms" }}>
              <Link to="/contact" className={btnSolid}>
                Scope your project
                <ArrowRight className="size-4" />
              </Link>
              <a href="#solutions" className={btnGhost}>
                See what we automate
              </a>
            </div>
            <p className="rise mt-4 text-sm text-ink-soft" style={{ animationDelay: "240ms" }}>
              <a
                className="font-medium text-ink underline decoration-brass underline-offset-4"
                href={phoneTel(company.phones[0])}
              >
                {company.phones[0]}
              </a>
              <span className="px-2 text-line">·</span>
              <a
                className="font-medium text-ink underline decoration-brass underline-offset-4"
                href={whatsappHref}
              >
                WhatsApp
              </a>
              <span className="px-2 text-line">·</span>
              <span className="text-muted">Replies within one working day</span>
            </p>
            <p className="rise mt-4 text-sm text-muted" style={{ animationDelay: "280ms" }}>
              {company.place}
              <span className="px-2 text-line">/</span>
              {company.reach}
            </p>
          </div>
          <aside className="rise lg:col-span-5" style={{ animationDelay: "180ms" }}>
            <div className="card-shadow rounded-3xl border border-line bg-card p-6 sm:p-7">
              <p className="kicker text-brass">How we choose</p>
              <p className="mt-3 font-display text-2xl leading-snug text-ink">
                Start with the work. Choose the simplest tool that fits.
              </p>
              <ol className="mt-6 space-y-4">
                {framework.map((item) => (
                  <li key={item.index} className="grid grid-cols-[auto_1fr] gap-3 border-t border-line pt-4">
                    <span className="font-display text-lg text-brass">{item.index}</span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-card" aria-label="Operational friction">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display-md text-ink">When routine work takes too much time.</h2>
              <p className="mt-4 text-muted">
                Whether you run a 50-person operation or work independently, manual handoffs and scattered records
                quietly eat your best hours.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-line border-y border-line">
                {problems.map((problem) => (
                  <li key={problem.index} className="flex items-baseline gap-4 py-3">
                    <span className="font-display text-brass">{problem.index}</span>
                    <span className="text-lg text-ink">{problem.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted">{industries.join("  ·  ")}</p>
        </div>
      </section>

      <section id="solutions" className="bg-ink text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="kicker text-brass-bright">What we do</p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="display-lg max-w-xl">Six services, each built around a specific problem.</h2>
            <p className="max-w-md text-paper/75">
              Start with the process that costs the most time or leaves work unfinished.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Highlight a solution">
            {services.map((service) => (
              <button
                key={service.slug}
                type="button"
                onClick={() => jumpTo(service.slug)}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors",
                  focus === service.slug
                    ? "border-brass-bright bg-brass-bright text-ink"
                    : "border-paper/20 text-paper hover:border-paper/50",
                )}
              >
                {service.nav}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.slug}
                id={`service-${service.slug}`}
                className={cn(
                  "stack-card flex flex-col justify-between rounded-3xl border bg-card p-6 text-ink sm:p-8",
                  focus === service.slug ? "border-brass ring-2 ring-brass/40" : "border-paper/10",
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-2xl text-brass">{service.index}</span>
                    <span className="kicker text-muted">{service.timeline}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-ink sm:text-3xl">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{service.summary}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {service.points.slice(0, 4).map((point) => (
                      <li key={point} className="rounded-xl bg-paper px-3 py-2.5 text-sm text-ink-soft">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5">
                  <p className="text-sm text-ink-soft">{service.outcome}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/solutions/$slug" params={{ slug: service.slug }} className={btnGhost}>
                      View details
                    </Link>
                    <Link to="/contact" search={{ need: service.slug }} className={btnSolid}>
                      {service.cta}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <Link to="/solutions" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper">
              Compare all six solutions
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="clients" className="border-t border-line bg-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest">Selected clients</p>
              <h2 className="display-lg mt-4 max-w-2xl text-ink">
                Organisations we have worked with across Nigeria and the US.
              </h2>
            </div>
            <p className="max-w-md text-muted">
              From marine infrastructure and freight logistics to engineering consultancies, heavy-haul transport, and
              humanitarian nonprofits.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clientReferences.map((client) => (
              <article key={client.url} className="flex flex-col rounded-3xl border border-line bg-card p-6">
                <p className="kicker text-brass">{client.sector}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{client.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{client.summary}</p>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest hover:underline"
                >
                  {client.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ArrowUpRight className="size-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="engagement" className="border-t border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="kicker text-forest">Who we work with &amp; how we engage</p>
          <h2 className="display-lg mt-4 max-w-2xl text-ink">
            Built for both businesses and individual operators.
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            Every engagement starts with a free 30-minute scoping conversation and a clear written scope before you
            commit to a build.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.index} className="flex flex-col rounded-3xl border border-line bg-paper p-6 sm:p-8">
                <p className="kicker text-brass">{audience.label}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{audience.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{audience.summary}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {audience.examples.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink-soft">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link to="/contact" search={{ need: audience.ctaNeed }} className={btnSolid}>
                    {audience.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <article key={model.index} className="rounded-2xl border border-line bg-paper p-5">
                <span className="font-display text-xl text-brass">{model.index}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{model.title}</h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-forest">{model.timeline}</p>
                <p className="mt-2 text-sm text-muted">{model.summary}</p>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/approach" className={btnGhost}>
              See full engagement models &amp; process
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="products" className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest">Products</p>
              <h2 className="display-lg mt-4 max-w-xl text-ink">Products for specific industries and tasks.</h2>
            </div>
            <p className="max-w-md text-muted">
              Explore our own software products for schools, trucking carriers, trade businesses, and teams using QR
              codes.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <article key={product.slug} className="flex flex-col rounded-3xl border border-line bg-card p-5">
                <p className="kicker text-brass">{product.sector}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{product.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted">{product.summary}</p>
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest"
                >
                  See {product.name}
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/products" className={btnGhost}>
              Explore all products
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="approach" className="bg-forest text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="kicker text-brass-bright">Our approach</p>
          <h2 className="display-lg mt-4 max-w-2xl">From discovery to delivery.</h2>
          <p className="mt-4 max-w-2xl text-paper/75">
            We begin by understanding the work, then agree on what to build, the timeline, and how you will run it.
          </p>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.index} className="bg-forest-deep p-6">
                <span className="font-display text-2xl text-brass-bright">{step.index}</span>
                <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-paper/75">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link to="/approach" className={cn(btnLight, "mt-8")}>
            Read how we work
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <section id="questions" className="border-t border-line bg-paper" aria-labelledby="questions-title">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }}
        />
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="kicker text-forest">Before the first call</p>
          <h2 id="questions-title" className="display-lg mt-4 max-w-2xl text-ink">
            Straight answers.
          </h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((item) => (
              <div key={item.q} className="grid gap-3 py-6 lg:grid-cols-12">
                <dt className="font-display text-2xl text-ink lg:col-span-5">{item.q}</dt>
                <dd className="text-muted lg:col-span-7">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="talk" className="px-5 pb-20 sm:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 rounded-3xl bg-ink px-6 py-12 text-paper sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="kicker text-brass-bright">Let's talk</p>
            <h2 className="display-lg mt-4">Tell us the task that takes too long.</h2>
            <p className="mt-4 text-paper/75">
              Whether you are running a growing business or working independently, we reply within one working day with
              a practical first step.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={btnLight}>
              Scope your project
              <ArrowRight className="size-4" />
            </Link>
            <a href={whatsappHref} className={btnLine}>
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
