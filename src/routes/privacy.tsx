import { createFileRoute, Link } from "@tanstack/react-router";
import { company } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { pageMeta } from "@/lib/seo";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

const description =
  "How Skoorite Limited collects, uses, stores, and protects personal data submitted through our website and contact forms.";

export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy — Skoorite", description, "/privacy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageIntro
        kicker="Legal"
        title="Privacy Policy"
        lede="How Skoorite Limited collects, uses, and protects personal information shared with us through this website."
      />
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8">
        <div className="space-y-10 rounded-3xl border border-line bg-card p-6 text-ink-soft sm:p-10">
        <p className="text-sm text-muted">Last updated: 26 December 2026</p>

        <section className="space-y-3">
          <h2 className="display-md text-ink">1. Who we are</h2>
          <p>
            This website is operated by <strong className="text-ink">{company.legal}</strong> ({company.rc}), a
            software engineering and business automation company registered in Nigeria and based in {company.place}.
            For privacy questions or data requests, contact{" "}
            <a className="font-medium text-forest underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">2. What personal data we collect</h2>
          <p>When you submit our contact form or communicate with us, we collect only the details you choose to provide:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Your name and email address.</li>
            <li>Your organisation or project name (optional).</li>
            <li>The service or product you selected and the contents of your message.</li>
            <li>Basic technical metadata handled by our hosting infrastructure to keep the site reliable and prevent abuse.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">3. How we use your data</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>To read, understand, and respond to your enquiry.</li>
            <li>To prepare a requested scope, proposal, or product trial.</li>
            <li>To prevent spam and abusive automated submissions.</li>
          </ul>
          <p>We do not sell, rent, or trade your personal details to third parties, and we do not run third-party advertising trackers on this website.</p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">4. Service providers and international transfers</h2>
          <p>
            To run this website and deliver enquiry emails reliably, we use trusted infrastructure providers including
            Vercel (web hosting) and Resend (transactional email delivery). These providers process data solely to
            deliver those services under their respective security and privacy commitments.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">5. Data retention</h2>
          <p>
            We keep enquiry records only as long as reasonably necessary to respond to your request, manage an active
            client relationship, or satisfy legal and accounting obligations. You may ask us to delete your enquiry
            records at any time.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="display-md text-ink">6. Your rights</h2>
          <p>
            In line with the Nigeria Data Protection Act (NDPA) 2023 and applicable data protection laws, you have the
            right to request access to the personal data we hold about you, ask for inaccurate details to be corrected,
            request deletion of your data, or withdraw consent to further contact. Send requests to{" "}
            <a className="font-medium text-forest underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            .
          </p>
        </section>

        <section className="border-t border-line pt-6 text-sm text-muted">
          See also our{" "}
          <Link to="/terms" className="font-medium text-forest underline">
            Terms of Use
          </Link>{" "}
          or{" "}
          <Link to="/contact" className="font-medium text-forest underline">
            contact us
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
