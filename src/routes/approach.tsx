import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { engagementModels, framework, steps, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "How Skoorite scopes, builds, and hands over workflow automation, AI systems, and custom software — from discovery to production.";

export const Route = createFileRoute("/approach")({
  head: () => pageMeta("How Skoorite works — from discovery to delivery", description, "/approach"),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <PageIntro
        kicker="Our approach"
        title="From discovery to handover, without unnecessary complexity."
        lede="We start with the operational bottleneck, choose the simplest technology that removes it, and document everything so your team owns what we build."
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
            <Link to="/solutions" className={btnGhost}>
              Explore our services
            </Link>
          </>
        }
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <p className="kicker text-forest">Delivery sequence</p>
          <h2 className="display-md mt-3 text-ink">Four stages from first call to live handover.</h2>
        </div>

        <ol className="relative mt-12 space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:hidden before:w-px before:bg-line sm:before:block">
          {steps.map((step) => (
            <li key={step.index} className="relative sm:pl-16">
              <span
                aria-hidden
                className="hidden size-12 items-center justify-center rounded-full border border-forest/30 bg-card font-display text-lg text-forest sm:absolute sm:left-0 sm:top-6 sm:inline-flex"
              >
                {step.index}
              </span>
              <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xl text-brass sm:hidden">{step.index}</span>
                    <h3 className="font-display text-2xl text-ink">{step.title}</h3>
                  </div>
                  <span className="whitespace-nowrap rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                    Stage {step.index}
                  </span>
                </div>
                <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <p className="kicker text-forest">Engineering judgement</p>
          <h2 className="display-md mt-3 max-w-2xl text-ink">Rules first. AI where language is messy. Software when it must last.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {framework.map((item, idx) => (
              <div key={item.title} className="rounded-3xl border border-line bg-card p-6 sm:p-8">
                <span className="font-display text-2xl text-brass">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-2xl text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <p className="kicker text-forest">Ways to work with us</p>
          <h2 className="display-md mt-3 text-ink">Clear engagement models, fixed scopes.</h2>
          <p className="mt-3 text-muted">
            Every engagement begins with an agreed written scope and measurable first deliverable.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {engagementModels.map((model) => (
            <article key={model.index} className="flex flex-col rounded-3xl border border-line bg-card p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl text-brass">{model.index}</span>
                <span className="whitespace-nowrap rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                  {model.timeline}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl text-ink">{model.title}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{model.bestFor}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{model.summary}</p>
              <ul className="mt-5 flex-1 space-y-2 border-t border-line pt-5 text-sm text-ink-soft">
                {model.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-line pt-4 text-xs font-medium text-ink-soft">
                <span className="text-muted">Pricing basis: </span>
                {model.pricingBasis}
              </p>
            </article>
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">Start with a 30-minute call</p>
              <h2 className="display-md mt-3 text-paper">Bring one process that costs you hours.</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                We will map the workflow with you and tell you plainly what is worth automating first.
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
