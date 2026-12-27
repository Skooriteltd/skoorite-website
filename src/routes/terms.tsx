import { createFileRoute, Link } from "@tanstack/react-router";
import { company } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { pageMeta } from "@/lib/seo";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

const description =
  "Terms governing use of the Skoorite Limited website, service descriptions, and client project engagements.";

export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms of Use — Skoorite", description, "/terms"),
  component: TermsPage,
});

function TermsPage() {
  return (
    <>
      <PageIntro
        kicker="Legal"
        title="Terms of Use"
        lede="Terms governing your use of this website and how project engagements with Skoorite Limited are agreed."
      />
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8">
        <div className="space-y-10 rounded-3xl border border-line bg-card p-6 text-ink-soft sm:p-10">
        <p className="text-sm text-muted">Last updated: 26 December 2026</p>

        <section className="space-y-3">
          <h2 className="display-md text-ink">1. About this website</h2>
          <p>
            This website is provided by <strong className="text-ink">{company.legal}</strong> ({company.rc}) to
            describe our automation, applied AI, custom software services, and software products. By accessing this
            site, you agree to use it lawfully and not attempt to disrupt, scrape abusively, or misuse our contact
            forms.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">2. Project scopes and separate agreements</h2>
          <p>
            Information on this website—including typical timelines, service descriptions, and engagement models—is for
            general guidance only and does not constitute a binding offer. All paid client projects, custom software
            builds, retainers, and product subscriptions are governed by a separate written proposal, statement of work,
            or service agreement signed by both parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">3. Intellectual property</h2>
          <p>
            The Skoorite name, SkOORite wordmark, website copy, and visual design belong to {company.legal}. Client
            organisation names and links referenced on this site belong to their respective owners. For custom client
            software builds, ownership and licensing of deliverables are specified in the applicable project agreement.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">4. External links</h2>
          <p>
            This website contains links to external websites, including selected client organisations and messaging
            platforms such as WhatsApp. We do not control those third-party sites and are not responsible for their
            content or privacy practices.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">5. Limitation of liability</h2>
          <p>
            This website is provided on an &ldquo;as is&rdquo; basis. While we take care to keep information accurate
            and available, {company.legal} is not liable for indirect or consequential losses arising from use of this
            website.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">6. Governing law &amp; contact</h2>
          <p>
            These terms are governed by the laws of the Federal Republic of Nigeria. Questions about these terms may be
            sent to{" "}
            <a className="font-medium text-forest underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </section>

        <section className="border-t border-line pt-6 text-sm text-muted">
          See also our{" "}
          <Link to="/privacy" className="font-medium text-forest underline">
            Privacy Policy
          </Link>
          .
        </section>
        </div>
      </div>
      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <ConnectExpertCta />
        </div>
      </section>
    </>
  );
}
