import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { audiences, clientReferences, company, industries, values } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";
import { pageMeta } from "@/lib/seo";

const description =
  "Skoorite Limited (RC1802405) is a Lagos company building workflow automation, applied AI, and custom software for businesses and individuals.";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About Skoorite — automation and product engineering", description, "/about"),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About us"
        title="The company behind the systems."
        lede="Skoorite Limited builds workflow automation, applied AI, and custom software for businesses and individuals tired of running repeatable work by hand."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section>
              <h2 className="display-md text-ink">Why we exist</h2>
              <p className="mt-4 text-muted">
                Manual handoffs, five logins and a spreadsheet that only one person understands are an operating model.
                They are also why growth feels heavier than it should.
              </p>
              <p className="mt-4 text-muted">
                We replace that friction with systems people can run—whether for a multi-site company or an independent
                operator. Client engineering is our core practice; Schoolplex, Haulpad, Virtuemint and Sleet come from
                the same engineering discipline.
              </p>
              <p className="mt-6 text-sm text-muted">
                <span className="font-semibold text-ink">Sectors we work across: </span>
                {industries.join(" · ")}
              </p>
            </section>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-forest p-6 text-paper sm:p-8">
              <p className="kicker text-brass-bright">Mission</p>
              <p className="mt-3 font-display text-2xl leading-snug">
                Make operations easier to run: fewer manual steps, clearer decisions, software that matches the work.
              </p>
              <p className="kicker mt-8 text-brass-bright">Where we are headed</p>
              <p className="mt-3 text-paper/80">
                To become a trusted automation and product engineering partner for operators across Africa and beyond—for
                a single workflow or a complete platform.
              </p>
              <p className="mt-6 text-sm text-paper/70">
                {company.place}. {company.reach}.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-line pt-16">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kicker text-forest">Who we work with</p>
              <h2 className="display-md mt-3 text-ink">Built for both businesses and independent operators</h2>
            </div>
            <Link
              to="/approach"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:underline"
            >
              See engagement models
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.index} className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
                <p className="kicker text-brass">{audience.label}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{audience.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{audience.summary}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5 text-sm text-ink-soft">
                  {audience.examples.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link to="/contact" search={{ need: audience.ctaNeed }} className={cn(btnSolid, "h-10 px-4 text-sm")}>
                    {audience.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-16">
          <p className="kicker text-forest">Selected clients</p>
          <h2 className="display-md mt-3 text-ink">Organisations we have worked with</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {clientReferences.map((client) => (
              <article key={client.url} className="flex flex-col rounded-3xl border border-line bg-card p-5">
                <p className="kicker text-brass">{client.sector}</p>
                <h3 className="mt-2 font-display text-xl text-ink">{client.name}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{client.summary}</p>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest hover:underline"
                >
                  {client.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ArrowUpRight className="size-4" />
                </a>
              </article>
            ))}
            <article className="flex flex-col justify-between rounded-3xl border border-forest/20 bg-paper-2 p-5">
              <div>
                <p className="kicker text-forest">Your project next</p>
                <h3 className="mt-2 font-display text-xl text-ink">Have a system to build or automate?</h3>
                <p className="mt-2 text-sm text-muted">
                  Share the workflow slowing your team down. We reply within one working day with a practical first step.
                </p>
              </div>
              <div className="mt-5">
                <Link to="/contact" className={cn(btnSolid, "h-10 px-4 text-sm")}>
                  Scope your project
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-16">
          <h2 className="display-md text-ink">What we hold ourselves to</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {values.map((item) => (
              <div key={item.title} className="grid gap-2 py-5 lg:grid-cols-12">
                <dt className="font-display text-xl text-ink lg:col-span-4">{item.title}</dt>
                <dd className="text-muted lg:col-span-8">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14 flex flex-col gap-6 rounded-3xl border border-line bg-card p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="display-md text-ink">Tell us which process is costing the hours.</h2>
            <p className="mt-2 max-w-xl text-muted">
              We will tell you plainly whether the answer is a rule, an AI step, or software built to fit.
            </p>
          </div>
          <Link to="/contact" className={btnSolid}>
            Scope your project
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
