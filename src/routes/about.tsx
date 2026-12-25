import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { company, values } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";

const description =
  "Skoorite Limited, RC1802405, is a Lagos company for business automation, applied AI and custom software. Better systems. Better business.";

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
        lede="Skoorite Limited builds automation, applied AI and custom software for organisations that are tired of running the business by hand."
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <section>
              <h2 className="display-md text-ink">Why we exist</h2>
              <p className="mt-4 text-muted">
                Manual handoffs, five logins and a spreadsheet that only one person understands are an operating model. They are also why growth feels heavier than it should.
              </p>
              <p className="mt-4 text-muted">
                We replace that friction with systems people can run. Client work is the practice. Schoolplex, Haulpad, Virtuemint and Sleet come from the same engineering.
              </p>
            </section>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl bg-forest p-6 text-paper sm:p-8">
              <p className="kicker text-brass-bright">Mission</p>
              <p className="mt-3 font-display text-2xl leading-snug">
                Make the operation easier to run: fewer manual steps, clearer decisions, software that matches the work.
              </p>
              <p className="kicker mt-8 text-brass-bright">Where we are headed</p>
              <p className="mt-3 text-paper/80">
                The firm African operators call when the process is the problem. Practical automation and engineered products, for a single workflow or a whole platform.
              </p>
              <p className="mt-6 text-sm text-paper/70">{company.place}. {company.reach}.</p>
            </div>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="display-md text-ink">What we hold ourselves to</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {values.map((value) => (
              <div key={value.title} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="font-medium text-ink sm:col-span-4">{value.title}</dt>
                <dd className="text-muted sm:col-span-8">{value.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 flex flex-col items-start gap-5 rounded-3xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-3xl text-ink">Tell us which process is costing the hours.</h2>
            <p className="mt-2 max-w-xl text-muted">
              We will say whether the answer is a rule, an AI step, or software that does not exist yet.
            </p>
          </div>
          <Link to="/contact" className={btnSolid}>
            Start a conversation
            <ArrowRight className="size-4" />
          </Link>
        </section>
      </div>
    </>
  );
}
