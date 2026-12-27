import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/data/content";
import { cn } from "@/lib/cn";

/**
 * Truthful capability highlights, drawn only from each product's facts in
 * src/data/content.ts. No counts, revenue or vanity metrics.
 */
const highlights: Record<string, { label: string; detail: string }[]> = {
  schoolplex: [
    { label: "Offline-ready", detail: "CBT exams that keep running when the network drops" },
    { label: "School band", detail: "Priced by school size, not per pupil" },
  ],
  haulpad: [
    { label: "Load check", detail: "Contribution and break-even before you accept" },
    { label: "One document", detail: "Dispatch, POD, settlement and invoice reuse it" },
  ],
  virtuemint: [
    { label: "Industry-built", detail: "Dental, legal, hospitality, auto and realty" },
    { label: "All-in-one", detail: "Public site and trade operations on one account" },
  ],
  sleet: [
    { label: "Dynamic QR", detail: "Change the destination after the print run" },
    { label: "Privacy-safe", detail: "Scan records do not store an IP address" },
  ],
};

const pad = (index: number) => String(index + 1).padStart(2, "0");

function ExploreLink({
  slug,
  name,
  className,
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug }}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-brass-bright transition-colors hover:text-white",
        className,
      )}
    >
      <span className="border-b border-brass-bright/50 pb-0.5 transition-colors group-hover/link:border-white">
        Explore {name}
      </span>
      <ArrowRight
        className="size-4 transition-transform group-hover/link:translate-x-1"
        aria-hidden
      />
    </Link>
  );
}

function Highlights({ slug, className }: { slug: string; className?: string }) {
  const items = highlights[slug] ?? [];
  return (
    <dl className={cn("grid gap-5 sm:grid-cols-2 sm:gap-8", className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="font-display text-2xl text-brass-bright sm:text-[1.7rem]">{item.label}</dt>
          <dd className="mt-1 text-sm leading-6 text-white/75">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const accordionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const product = products[active];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = products.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  function onAccordionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = products.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    accordionRefs.current[next]?.focus();
  }

  return (
    <>
      {/* Desktop: seamless split panel */}
      <div className="hidden overflow-hidden rounded-3xl border border-line/60 bg-[#1a1022] shadow-xl lg:grid lg:grid-cols-12">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="Skoorite products"
          className="flex flex-col lg:col-span-4"
        >
          {products.map((item, index) => {
            const selected = index === active;
            const tabId = `${baseId}-tab-${item.slug}`;
            const panelId = `${baseId}-panel`;
            return (
              <div
                key={item.slug}
                className={cn(
                  "flex flex-col transition-colors duration-300",
                  selected
                    ? "flex-1 bg-forest text-white"
                    : "border-t border-white/10 bg-[#1a1022] first:border-t-0 hover:bg-[#261636]",
                  selected && index > 0 && "border-t border-white/10",
                )}
              >
                <button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={cn(
                    "group flex w-full items-center gap-5 px-7 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brass-bright xl:px-8",
                    selected ? "pb-4 pt-8" : "min-h-[5.25rem] py-5",
                  )}
                >
                  <span
                    className={cn(
                      "w-6 shrink-0 text-sm font-semibold tabular-nums",
                      selected ? "text-brass-bright" : "text-brass-bright/80",
                    )}
                  >
                    {pad(index)}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-display text-2xl",
                      selected ? "text-white" : "text-white/85 group-hover:text-white",
                    )}
                  >
                    {item.name}
                  </span>
                  <ArrowRight
                    aria-hidden
                    className={cn(
                      "size-5 shrink-0 transition-transform",
                      selected
                        ? "text-white"
                        : "text-white/60 group-hover:translate-x-1 group-hover:text-white",
                    )}
                  />
                </button>
                {selected ? (
                  <div
                    id={panelId}
                    role="tabpanel"
                    aria-labelledby={tabId}
                    className="flex flex-1 flex-col px-7 pb-8 pl-[4.5rem] xl:px-8 xl:pl-[4.75rem]"
                  >
                    <p className="max-w-xs text-[0.95rem] leading-7 text-white/85">{item.summary}</p>
                    <div className="mt-auto pt-6">
                      <ExploreLink slug={item.slug} name={item.name} />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="relative flex flex-col bg-gradient-to-br from-[#231034] via-[#1a1022] to-[#120a19] lg:col-span-8">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-forest/30 blur-3xl"
          />
          <div className="relative flex flex-1 items-center justify-center px-8 pb-6 pt-10 xl:px-12 xl:pt-12">
            <div className="relative aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-paper shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)] ring-1 ring-white/5">
              {products.map((item, index) => (
                <img
                  key={item.slug}
                  src={item.image.src}
                  alt={index === active ? item.image.alt : ""}
                  aria-hidden={index !== active}
                  width={item.image.width}
                  height={item.image.height}
                  loading="eager"
                  decoding="async"
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out motion-reduce:transition-none",
                    index === active ? "scale-100 opacity-100" : "scale-[1.015] opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="relative border-t border-white/10 bg-[#120a19]/55 px-8 py-7 backdrop-blur-sm xl:px-12">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                {product.sector}
              </span>
            </div>
            <Highlights key={product.slug} slug={product.slug} />
          </div>
        </div>
      </div>

      {/* Mobile & tablet: stacked accordion */}
      <div className="overflow-hidden rounded-3xl border border-line/60 bg-[#1a1022] shadow-xl lg:hidden">
        {products.map((item, index) => {
          const selected = index === active;
          const headerId = `${baseId}-m-head-${item.slug}`;
          const panelId = `${baseId}-m-panel-${item.slug}`;
          return (
            <div
              key={item.slug}
              className={cn(
                "transition-colors duration-300",
                index > 0 && "border-t border-white/10",
                selected ? "bg-forest" : "bg-[#1a1022]",
              )}
            >
              <h3>
                <button
                  ref={(el) => {
                    accordionRefs.current[index] = el;
                  }}
                  id={headerId}
                  type="button"
                  aria-expanded={selected}
                  aria-controls={panelId}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onAccordionKeyDown(event, index)}
                  className={cn(
                    "group flex min-h-14 w-full items-center gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-brass-bright sm:px-7",
                    !selected && "hover:bg-[#261636]",
                  )}
                >
                  <span className="w-6 shrink-0 text-sm font-semibold tabular-nums text-brass-bright">
                    {pad(index)}
                  </span>
                  <span className="flex-1 font-display text-xl text-white sm:text-2xl">{item.name}</span>
                  <ArrowRight
                    aria-hidden
                    className={cn(
                      "size-5 shrink-0 text-white/70 transition-transform duration-300",
                      selected && "rotate-90 text-white",
                    )}
                  />
                </button>
              </h3>
              {selected ? (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headerId}
                  className="px-5 pb-7 sm:px-7"
                >
                  <p className="pl-10 text-[0.95rem] leading-7 text-white/85">{item.summary}</p>
                  <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#231034] via-[#1a1022] to-[#120a19] p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] sm:p-5">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="eager"
                      decoding="async"
                      className="aspect-[16/9] w-full rounded-lg object-cover"
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                    {item.sector}
                  </p>
                  <Highlights slug={item.slug} className="mt-3" />
                  <div className="mt-5">
                    <ExploreLink slug={item.slug} name={item.name} />
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </>
  );
}
