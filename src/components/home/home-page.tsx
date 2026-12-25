import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  company,
  faqs,
  framework,
  industries,
  outcomes,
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
      block: "start",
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
              Automation and software
              <span className="mt-1 block italic text-forest">for the way you work.</span>
            </h1>
            <p className="rise mt-5 font-display text-2xl text-ink" style={{ animationDelay: "140ms" }}>
              {company.tagline}
            </p>
            <p className="rise mt-6 max-w-xl text-lg text-ink-soft" style={{ animationDelay: "180ms" }}>
              Skoorite helps organisations automate routine work, apply AI to defined tasks and build software that fits their operations.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "220ms" }}>
              <Link to="/contact" className={btnSolid}>
                Tell us the process
                <ArrowRight className="size-4" />
              </Link>
              <a href="#solutions" className={btnGhost}>
                Explore our solutions
              </a>
            </div>
            <p className="rise mt-4 text-sm text-ink-soft" style={{ animationDelay: "240ms" }}>
              <a className="font-medium text-ink underline decoration-brass underline-offset-4" href={phoneTel(company.phones[0])}>
                {company.phones[0]}
              </a>
              <span className="px-2 text-line">·</span>
              <a className="font-medium text-ink underline decoration-brass underline-offset-4" href={whatsappHref}>
                WhatsApp
              </a>
            </p>
            <p className="rise mt-4 text-sm text-muted" style={{ animationDelay: "280ms" }}>
              {company.place}
              <span className="px-2 text-line">/</span>
              Africa and beyond
            </p>
          </div>
          <aside className="rise lg:col-span-5" style={{ animationDelay: "180ms" }}>
            <div className="card-shadow rounded-3xl border border-line bg-card p-6 sm:p-7">
              <p className="kicker text-brass">How we choose</p>
              <p className="mt-3 font-display text-2xl leading-snug text-ink">
                Start with the work. Choose the tool that fits.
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
              <p className="mt-6 text-muted">
                We help teams reduce manual handoffs and keep track of work that needs a person's attention.
              </p>
            </div>
          </div>
          <p className="mt-10 text-sm text-muted">
            {industries.join("  ·  ")}
          </p>
        </div>
      </section>

      <section id="solutions" className="bg-ink text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 pb-6 pt-16 sm:px-8 sm:pt-20">
          <p className="kicker text-brass-bright">What we do</p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="display-lg max-w-xl">Six ways we make the operation work better.</h2>
            <p className="max-w-md text-paper/75">
              Start with the process that takes too much time or leaves work unfinished.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Jump to a solution">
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
        </div>

        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          {services.map((service, index) => (
            <div key={service.slug} className="stack-lane">
              <article
                id={`service-${service.slug}`}
                className={cn(
                  "stack-card flex flex-col justify-between rounded-3xl border bg-card p-6 text-ink sm:p-8 lg:p-10",
                  focus === service.slug ? "border-brass" : "border-paper/10",
                )}
                style={{
                  top: `calc(4.75rem + ${index * 12}px)`,
                  zIndex: index + 1,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-3xl text-brass">{service.index}</span>
                  <span className="kicker text-muted">{service.nav}</span>
                </div>
                <div className="my-6 grid items-end gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="display-lg text-ink">{service.title}</h3>
                    <p className="mt-4 max-w-md text-base text-muted sm:text-lg">{service.summary}</p>
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {service.points.slice(0, 4).map((point) => (
                      <li key={point} className="rounded-xl bg-paper px-3 py-3 text-sm text-ink-soft">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-md text-sm text-ink-soft">{service.outcome}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to="/solutions/$slug"
                      params={{ slug: service.slug }}
                      className={btnGhost}
                    >
                      View solution
                    </Link>
                    <Link to="/contact" search={{ need: service.slug }} className={btnSolid}>
                      {service.cta}
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
        <div className="mx-auto flex w-full max-w-6xl justify-end px-5 pb-16 sm:px-8">
          <Link to="/solutions" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper">
            Compare all six solutions
            <ArrowRight className="size-4" />
          </Link>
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
              Explore our products for schools, carriers, businesses and teams using QR codes.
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
              Explore our products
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
            We begin by understanding the work, then agree on what to build and how the team will use it.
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

      <section id="stories" className="bg-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
          <p className="kicker text-forest">Practical applications</p>
          <h2 className="display-lg mt-4 max-w-2xl text-ink">Where better systems can help.</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {outcomes.map((item) => (
              <article key={item.title} className="rounded-3xl border border-line bg-card p-6 sm:p-8">
                <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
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
            <h2 className="display-lg mt-4">Your next improvement starts with a conversation.</h2>
            <p className="mt-4 text-paper/75">
              Tell us what slows the business down, what you want to improve, or what you would like to build. We will help you identify a practical way forward.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={btnLight}>
              Start a conversation
              <ArrowRight className="size-4" />
            </Link>
            <a href="#solutions" className={btnLine}>
              Find the right solution
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
