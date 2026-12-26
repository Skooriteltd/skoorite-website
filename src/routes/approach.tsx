import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { audiences, engagementModels, framework, steps } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "How Skoorite works with businesses and individuals: discovery, fixed-scope automation pilots, custom software builds, and optional support retainers.";

export const Route = createFileRoute("/approach")({
  head: () => pageMeta("How Skoorite works — process and engagement models", description, "/approach"),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <PageIntro
        kicker="Our approach"
        title="From business challenges to working solutions."
        lede="Every solution starts with the real workflow and the outcome you need. We work with both businesses and individual operators, choosing the simplest technology that solves the problem."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <ol className="space-y-0">
          {steps.map((step) => (
            <li key={step.index} className="grid gap-4 border-t border-line py-8 sm:grid-cols-12">
              <span className="font-display text-3xl text-brass sm:col-span-2">{step.index}</span>
              <div className="sm:col-span-10">
                <h2 className="font-display text-3xl text-ink">{step.title}</h2>
                <p className="mt-3 max-w-2xl text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="mt-10">
          <p className="kicker text-forest">Engagement models</p>
          <h2 className="display-md mt-3 text-ink">How engagements are scoped and priced</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Every project begins with a free 30-minute scoping call. We quote a fixed scope and timeline before build
            work starts, so you know what is being delivered and what it costs upfront.
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {engagementModels.map((model) => (
              <article key={model.index} className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-2xl text-brass">{model.index}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest">{model.timeline}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl text-ink">{model.title}</h3>
                <p className="mt-1 text-xs font-medium text-muted">Best for: {model.bestFor}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{model.summary}</p>
                <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-4">
                  {model.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ink-soft">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-forest" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{model.pricingBasis}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <p className="kicker text-forest">Who we serve</p>
          <h2 className="display-md mt-3 text-ink">Businesses and individuals</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {audiences.map((audience) => (
              <article key={audience.index} className="rounded-3xl border border-line bg-paper-2/60 p-6 sm:p-8">
                <p className="kicker text-brass">{audience.label}</p>
                <h3 className="mt-3 font-display text-2xl text-ink">{audience.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{audience.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl bg-ink px-6 py-10 text-paper sm:px-10">
          <p className="kicker text-brass-bright">Technology decision</p>
          <h2 className="display-md mt-4 max-w-2xl">The right technology for the right problem.</h2>
          <p className="mt-4 max-w-2xl text-paper/75">
            Not every process needs artificial intelligence. Some work is best handled by predictable rules. Other work
            needs a system that can interpret information or respond to changing conditions. We choose based on the
            problem, not the trend.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {framework.map((item) => (
              <article key={item.index} className="rounded-2xl border border-paper/15 p-5">
                <p className="font-display text-xl text-brass-bright">{item.index}</p>
                <h3 className="mt-3 font-medium">{item.title}</h3>
                <p className="mt-2 text-sm text-paper/75">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="display-md text-ink">Built around your real work</h2>
            <p className="mt-4 text-muted">
              Packaged software often stops at the edge of how a team or operator actually works. We connect or replace
              that edge: one workflow, or the operation around it.
            </p>
          </div>
          <div>
            <h2 className="display-md text-ink">After launch</h2>
            <p className="mt-4 text-muted">
              You receive full documentation, clean handover, and source ownership for custom builds. Ongoing support
              retainers are available when you want us on call—never required.
            </p>
          </div>
        </section>

        <Link to="/contact" className={`${btnSolid} mt-12`}>
          Book a free 30-minute scoping call
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </>
  );
}
