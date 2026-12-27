import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { faqs, whatsappHref } from "@/data/content";
import { JsonLd, PageIntro } from "@/components/site/chrome";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

const description =
  "Straight answers to common questions about Skoorite's automation, AI, custom software services, timelines, and working process.";

export const Route = createFileRoute("/faq")({
  head: () => pageMeta("FAQ — Straight answers from Skoorite", description, "/faq"),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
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
      <PageIntro
        kicker="Before the first call"
        title="Straight answers."
        lede="Common questions about what Skoorite builds, who we work with, and what happens after you get in touch."
        actions={
          <>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnSolid}
            >
              Ask us on WhatsApp
              <ArrowRight className="size-4" />
            </a>
            <Link to="/contact" search={{ tab: "brief" }} className={btnGhost}>
              Send a project brief
            </Link>
          </>
        }
      />
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <dl className="divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <div key={item.q} className="grid gap-3 py-7 lg:grid-cols-12">
              <dt className="font-display text-2xl text-ink lg:col-span-5">{item.q}</dt>
              <dd className="leading-7 text-muted lg:col-span-7">{item.a}</dd>
            </div>
          ))}
        </dl>

        <ConnectExpertCta className="mt-16" />
      </div>
    </>
  );
}
