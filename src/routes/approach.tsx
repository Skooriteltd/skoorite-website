import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { framework, steps } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Skoorite starts from the process, then chooses rules, AI or custom engineering. Discover, build a working slice, deliver, and refine the same system.";

export const Route = createFileRoute("/approach")({
  head: () => pageMeta("How Skoorite works — from the process to a working system", description, "/approach"),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <>
      <PageIntro
        kicker="Our approach"
        title="From business challenges to working solutions."
        lede="Every solution starts with the business need, the operational reality and the outcome you intend. Technology comes after that, not before."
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

        <section className="mt-8 rounded-3xl bg-ink px-6 py-10 text-paper sm:px-10">
          <p className="kicker text-brass-bright">Technology decision</p>
          <h2 className="display-md mt-4 max-w-2xl">The right technology for the right problem.</h2>
          <p className="mt-4 max-w-2xl text-paper/75">
            Not every process needs artificial intelligence. Some work is best handled by predictable rules. Other work needs a system that can interpret information or respond to changing conditions. We choose based on the problem, not the trend.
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
            <h2 className="display-md text-ink">Built around your business</h2>
            <p className="mt-4 text-muted">
              Packaged software often stops at the edge of how a company actually works. We connect or replace that edge: one workflow, or the operation around it.
            </p>
          </div>
          <div>
            <h2 className="display-md text-ink">After launch</h2>
            <p className="mt-4 text-muted">
              We agree on support, ownership and the process for addressing issues after delivery as part of the project scope.
            </p>
          </div>
        </section>

        <Link to="/contact" className={`${btnSolid} mt-12`}>
          Discuss your business needs
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </>
  );
}
