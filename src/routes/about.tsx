import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { audiences, clientReferences, company, industries, values, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "About Skoorite Limited (RC1802405) in Lagos: workflow automation, practical AI, and custom software for businesses and individuals across Nigeria, Africa, and international markets.";

export const Route = createFileRoute("/about")({
  head: () => pageMeta("About Skoorite Limited — Lagos automation and software studio", description, "/about"),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About Skoorite"
        title="Better systems, built to be owned and used every day."
        lede={`${company.legal} (${company.rc}) is an automation, applied AI, and software engineering studio based in ${company.place}, working with organisations and founders across ${company.reach}.`}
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
              Our approach
            </Link>
          </>
        }
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <p className="kicker text-forest">Who we serve</p>
          <h2 className="display-md mt-3 text-ink">Built for both organisations and independent operators.</h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {audiences.map((audience) => (
            <article key={audience.index} className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
              <p className="kicker text-brass">{audience.label}</p>
              <h3 className="mt-3 font-display text-2xl text-ink">{audience.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{audience.summary}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5 text-sm text-ink-soft">
                {audience.examples.map((example) => (
                  <li key={example} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-2">
                <Link
                  to="/contact"
                  search={{ service: audience.ctaNeed }}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
                >
                  {audience.ctaLabel}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kicker text-forest">Selected clients</p>
              <h2 className="display-md mt-3 text-ink">Organisations we have worked with.</h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Verified client organisations across Nigeria and the United States.
            </p>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-card divide-y divide-line">
            {clientReferences.map((client) => (
              <div
                key={client.url}
                className="flex flex-col gap-3 px-6 py-5 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-xl text-ink">{client.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brass">{client.sector}</p>
                </div>
                <p className="text-sm leading-6 text-muted lg:col-span-5">{client.summary}</p>
                <div className="lg:col-span-3 lg:text-right">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest hover:underline"
                  >
                    {client.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="kicker text-forest">Sectors we support</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink-soft"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <p className="kicker text-forest">Standards</p>
        <h2 className="display-md mt-3 text-ink">What we hold ourselves to.</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {values.map((item) => (
            <div key={item.title} className="grid gap-2 py-6 lg:grid-cols-12">
              <dt className="font-display text-xl text-ink lg:col-span-4">{item.title}</dt>
              <dd className="text-sm leading-7 text-muted lg:col-span-8">{item.text}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Work with us</p>
              <h2 className="display-md mt-3 text-paper">Tell us which process is costing the hours.</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                We will tell you plainly whether the answer is a rule, an AI step, or software built to fit.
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
