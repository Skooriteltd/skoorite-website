import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/content";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";

type ProductStageMeta = {
  windowLabel: string;
  audienceTag: string;
  narrative: string;
  stagePills: string[];
  capabilities: { title: string; detail: string }[];
};

/**
 * Editorial stage metadata strictly derived from each product's facts in
 * src/data/content.ts. No invented counts, revenue, or vanity metrics.
 */
const stageMeta: Record<string, ProductStageMeta> = {
  schoolplex: {
    windowLabel: "Schoolplex · Academic Console",
    audienceTag: "Schools & multi-campus",
    narrative:
      "Result processing, fee tracking, and CBT for the term you are in—without asking staff to learn a whole system in one week. Start with the module hurting most this term, priced by school size rather than per pupil.",
    stagePills: ["Offline-ready CBT", "Priced by school band", "30-day trial by request"],
    capabilities: [
      {
        title: "Results & review",
        detail: "Teachers submit, management approves, and parents receive reports via portal, email, or WhatsApp.",
      },
      {
        title: "Live fee ledger",
        detail: "One fee structure, real-time balances, and receipts matched to payments without manual reconciliation.",
      },
      {
        title: "Offline-ready CBT",
        detail: "Timed subject exams that keep running when the network drops and sync when connection returns.",
      },
    ],
  },
  haulpad: {
    windowLabel: "Haulpad · Load Profitability",
    audienceTag: "US carriers · 3–10 trucks",
    narrative:
      "Load-profitability software for independent trucking carriers running on rate confirmations, WhatsApp, and spreadsheets. Put fuel, deadhead, and driver pay in front of the accept button—with no forced TMS migration.",
    stagePills: ["Take · Negotiate · Reject", "WhatsApp & email intake", "No double entry"],
    capabilities: [
      {
        title: "Pre-accept load check",
        detail: "Send a photo, PDF, or pasted rate for net contribution, per-mile yield, and break-even before committing.",
      },
      {
        title: "Single-document flow",
        detail: "Once accepted, dispatch, driver POD, settlement, and invoicing reuse the same rate confirmation.",
      },
      {
        title: "Actionable exceptions",
        detail: "Missing PODs, ready invoices, settlements, and overdue broker payments in one prioritized list.",
      },
    ],
  },
  virtuemint: {
    windowLabel: "Virtuemint · Vertical Edition",
    audienceTag: "Specialist trades",
    narrative:
      "A public presence and trade-specific operating tools on one governed platform for dental, legal, hospitality, auto, and realty operators. Each vertical gets its own vocabulary and workflow rather than a generic form with new labels.",
    stagePills: ["Governed vertical editions", "Shared billing & publishing", "Merchant-owned data"],
    capabilities: [
      {
        title: "Conversion-ready storefront",
        detail: "Versioned public pages built to capture bookings, enquiries, or visits on your own domain.",
      },
      {
        title: "Trade-native operations",
        detail: "Appointments, matters, and reservations stay distinct so workflows match how your vertical runs.",
      },
      {
        title: "Source-backed intelligence",
        detail: "Reporting and recommendations drawn strictly from your authorised operating records.",
      },
    ],
  },
  sleet: {
    windowLabel: "Sleet · Dynamic QR Studio",
    audienceTag: "Brands, printers & ops",
    narrative:
      "Dynamic QR infrastructure for packaging, print runs, and physical placements. Separate the printed symbol from its destination so campaigns, routing rules, and links evolve long after cartons leave the warehouse.",
    stagePills: ["Editable after print", "Privacy-safe scan logs", "Scoped API & GS1"],
    capabilities: [
      {
        title: "Post-print destination updates",
        detail: "Change URLs, campaign tags, geo-routing, expiry, or scan caps without reprinting a single symbol.",
      },
      {
        title: "Placement yield tracking",
        detail: "Measure unique scans against real physical touchpoints without storing visitor IP addresses.",
      },
      {
        title: "Scoped API & GS1 support",
        detail: "Mint dynamic codes, static offline payloads, or GS1 Digital Links programmatically or by hand.",
      },
    ],
  },
};

const pad = (index: number) => String(index + 1).padStart(2, "0");

export function ProductsCatalog() {
  return (
    <div className="space-y-8 sm:space-y-12 lg:space-y-14">
      {products.map((product, index) => {
        const meta = stageMeta[product.slug];
        const flipDesktop = index % 2 === 1;

        return (
          <article
            key={product.slug}
            id={product.slug}
            aria-labelledby={`product-heading-${product.slug}`}
            className="group scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-[0_24px_60px_-36px_rgb(26_16_34_/_0.26)] transition-shadow duration-300 hover:shadow-[0_32px_72px_-34px_rgb(51_0_103_/_0.22)] lg:grid lg:grid-cols-12"
          >
            {/* Visual Stage: always first on mobile/tablet; alternates left/right on desktop */}
            <div
              className={cn(
                "relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#231034] via-[#1a1022] to-[#120a19] p-5 sm:p-7 lg:col-span-7 lg:p-9",
                flipDesktop && "lg:order-2",
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:44px_44px]"
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute size-72 rounded-full bg-forest/35 blur-3xl",
                  flipDesktop ? "-bottom-24 -left-20" : "-right-20 -top-24",
                )}
              />

              {/* Top metadata bar */}
              <div className="relative mb-5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
                  <span className="tabular-nums text-brass-bright">{pad(index)}</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>{product.sector}</span>
                </span>
                {meta ? (
                  <span className="text-xs font-medium text-white/60">{meta.audienceTag}</span>
                ) : null}
              </div>

              {/* Elevated app/browser frame */}
              <div className="relative my-auto">
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  aria-label={`Explore ${product.name}`}
                  className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass-bright"
                >
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#120a19]/90 p-2 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/5 transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:p-2.5">
                    <div className="mb-2 flex items-center justify-between gap-3 px-1.5">
                      <span className="truncate text-[11px] font-semibold tracking-[0.08em] uppercase text-white/55">
                        {meta?.windowLabel ?? product.name}
                      </span>
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-brass-bright/90"
                      />
                    </div>
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-paper">
                      <img
                        src={product.image.src}
                        alt={product.image.alt}
                        width={product.image.width}
                        height={product.image.height}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.018] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                  </div>
                </Link>
              </div>

              {/* Bottom capability chips */}
              {meta?.stagePills.length ? (
                <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  {meta.stagePills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/80"
                    >
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brass-bright" />
                      {pill}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Editorial Content Column */}
            <div
              className={cn(
                "flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9 xl:p-10",
                flipDesktop && "lg:order-1",
              )}
            >
              <div>
                <p className="kicker text-brass">
                  {pad(index)} · {product.sector}
                </p>
                <h2
                  id={`product-heading-${product.slug}`}
                  className="mt-2.5 font-display text-3xl leading-[1.06] tracking-[-0.025em] text-ink sm:text-[2.2rem]"
                >
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className="mt-2.5 text-[0.95rem] font-semibold leading-6 text-ink-soft">
                  {product.headline}
                </p>
                <p className="mt-3 text-[0.95rem] leading-7 text-muted">
                  {meta?.narrative ?? product.lede}
                </p>

                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {(meta?.capabilities ??
                    product.points.slice(0, 3).map((point) => ({ title: point, detail: "" }))
                  ).map((item) => (
                    <li key={item.title} className="flex items-start gap-3 py-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brass"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                        {item.detail ? (
                          <p className="mt-0.5 text-sm leading-6 text-muted">{item.detail}</p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className={cn(btnSolid, "px-4 text-sm")}
                >
                  Explore {product.name}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  search={{ product: product.slug }}
                  className={cn(btnGhost, "px-4 text-sm")}
                >
                  Request a demo
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
