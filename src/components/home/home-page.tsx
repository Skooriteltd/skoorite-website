import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  audiences,
  clientReferences,
  company,
  framework,
  heroVisual,
  industries,
  phoneTel,
  problems,
  services,
  steps,
  whatsappHref,
} from "@/data/content";
import { ProductCarousel } from "@/components/home/product-carousel";
import { btnGhost, btnLight, btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <p className="kicker rise text-forest">{company.categories}</p>
            <h1 className="display-xl rise mt-4 text-ink" style={{ animationDelay: "80ms" }}>
              Cut the manual work{" "}
              <span className="mt-1 block italic text-forest">that slows your business down.</span>
            </h1>
            <p className="rise mt-5 max-w-xl text-lg text-ink-soft" style={{ animationDelay: "160ms" }}>
              Skoorite designs and builds workflow automation, practical AI, and custom software for businesses and
              individuals in Lagos and beyond. Start with one process that costs you time, fix it, and hand it over so
              you can run it.
            </p>
            <div className="rise mt-7 flex flex-wrap gap-3" style={{ animationDelay: "220ms" }}>
              <Link to="/contact" className={btnSolid}>
                Scope your project
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/solutions" className={btnGhost}>
                See what we automate
              </Link>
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
            <p className="rise mt-3 text-sm text-muted" style={{ animationDelay: "280ms" }}>
              {company.place}
              <span className="px-2 text-line">/</span>
              {company.reach}
            </p>
          </div>
          <aside className="rise lg:col-span-6" style={{ animationDelay: "160ms" }}>
            <div className="card-shadow overflow-hidden rounded-3xl border border-line bg-card">
              <div className="aspect-[4/3] overflow-hidden bg-paper-2">
                <img
                  src={heroVisual.src}
                  alt={heroVisual.alt}
                  width={heroVisual.width}
                  height={heroVisual.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid gap-4 border-t border-line p-5 sm:grid-cols-3 sm:p-6">
                {framework.map((item) => (
                  <div key={item.index}>
                    <p className="font-display text-sm text-brass">
                      {item.index} · {item.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-ink">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-card" aria-label="Operational friction">
        <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="display-md text-ink">When routine work slows the operation down.</h2>
              <p className="mt-4 text-muted">
                Chasing approvals in chat threads, reconciling invoices by hand, losing WhatsApp leads, and rebuilding
                the same weekly spreadsheet take time away from real work.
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

      <section className="bg-ink text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="kicker text-brass-bright">What we build</p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="display-lg max-w-xl">Services built around real operational bottlenecks.</h2>
            <p className="max-w-md text-paper/75">
              Open any service to review example workflows, deliverables, and typical timelines.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-paper/10 bg-card text-ink"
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
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-xl text-brass">{service.index}</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted">{service.timeline}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-ink">
                    <Link to="/solutions/$slug" params={{ slug: service.slug }} className="hover:text-forest">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{service.summary}</p>
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: service.slug }}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:underline"
                  >
                    Explore solution
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              to="/solutions"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper hover:text-brass-bright"
            >
              Compare all six solutions
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest">Products</p>
              <h2 className="display-lg mt-4 max-w-xl text-ink">Focused software for specific industries.</h2>
            </div>
            <p className="max-w-md text-muted">
              Step through our four software platforms for schools, trucking carriers, trade businesses, and dynamic QR
              operations.
            </p>
          </div>
          <div className="mt-10">
            <ProductCarousel />
          </div>
          <div className="mt-6">
            <Link to="/products" className={btnGhost}>
              Explore all products
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest">Selected clients</p>
              <h2 className="display-lg mt-4 max-w-2xl text-ink">
                Organisations we have partnered with in Nigeria and the US.
              </h2>
            </div>
            <p className="max-w-md text-muted">
              Spanning marine infrastructure, freight logistics, industrial engineering, heavy-haul transport, and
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
            <article className="flex flex-col justify-between rounded-3xl border border-dashed border-forest/35 bg-paper-2/50 p-6">
              <div>
                <p className="kicker text-forest">Your project next</p>
                <h3 className="mt-3 font-display text-2xl text-ink">Have an operational system in mind?</h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Tell us the workflow slowing your team down. We will map a practical first step within one working
                  day.
                </p>
              </div>
              <div className="mt-6">
                <Link to="/contact" className={btnSolid}>
                  Scope your project
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-forest">Who we work with</p>
              <h2 className="display-lg mt-4 max-w-2xl text-ink">
                Built for both businesses and independent operators.
              </h2>
            </div>
            <Link to="/approach" className={btnGhost}>
              See engagement models
              <ArrowRight className="size-4" />
            </Link>
          </div>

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
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="kicker text-brass-bright">Our approach</p>
              <h2 className="display-lg mt-4 max-w-2xl">From discovery to handover.</h2>
            </div>
            <Link to="/approach" className={cn(btnLight)}>
              Read how we work
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.index} className="bg-forest-deep p-6">
                <span className="font-display text-2xl text-brass-bright">{step.index}</span>
                <h3 className="mt-5 font-display text-2xl">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-paper/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 rounded-3xl border border-line bg-card px-6 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="kicker text-forest">Let's talk</p>
            <h2 className="display-lg mt-3 text-ink">Tell us the task that takes too long.</h2>
            <p className="mt-3 text-muted">
              Whether you are running a growing business or working independently, we reply within one working day with
              a practical first step.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className={btnSolid}>
              Scope your project
              <ArrowRight className="size-4" />
            </Link>
            <a href={whatsappHref} className={btnGhost}>
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
