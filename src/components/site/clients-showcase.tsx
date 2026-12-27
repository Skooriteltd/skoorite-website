import { useCallback, useEffect, useId, useRef, useState } from "react";

import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { clientReferences } from "@/data/content";
import { cn } from "@/lib/cn";

type ClientsShowcaseProps = {
  /** Show the "About our work" link (homepage). Omit on /about to avoid a self-link. */
  showAboutLink?: boolean;
  className?: string;
};

export function ClientsShowcase({ showAboutLink = true, className }: ClientsShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [canScroll, setCanScroll] = useState({ prev: false, next: true });
  const headingId = useId();

  const getSlides = useCallback(() => {
    const el = trackRef.current;
    if (!el) return [];
    return Array.from(el.querySelectorAll<HTMLElement>("[data-client-slide]"));
  }, []);

  const syncActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = getSlides();
    if (!slides.length) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScroll({ prev: el.scrollLeft > 2, next: el.scrollLeft < maxScroll - 2 });
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 2) {
      setActive(slides.length - 1);
      return;
    }
    let closest = 0;
    let minDist = Infinity;
    slides.forEach((slide, idx) => {
      const target = Math.min(slide.offsetLeft - slides[0].offsetLeft, maxScroll);
      const dist = Math.abs(target - el.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActive(closest);
  }, [getSlides]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncActive);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncActive);
    syncActive();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncActive);
    };
  }, [syncActive]);

  const slideTarget = (index: number) => {
    const el = trackRef.current;
    const slides = getSlides();
    if (!el || !slides.length) return 0;
    const clamped = Math.max(0, Math.min(index, slides.length - 1));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    return Math.min(slides[clamped].offsetLeft - slides[0].offsetLeft, maxScroll);
  };

  const scrollToLeft = (left: number) => {
    const el = trackRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const scrollToIndex = (index: number) => {
    scrollToLeft(slideTarget(index));
    setActive(Math.max(0, Math.min(index, clientReferences.length - 1)));
  };

  // Step by whole cards, skipping positions that clamp to the same scroll offset near the end.
  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const current = el.scrollLeft;
    const count = clientReferences.length;
    if (direction === 1) {
      for (let i = 0; i < count; i += 1) {
        if (slideTarget(i) > current + 2) {
          scrollToIndex(i);
          return;
        }
      }
    } else {
      for (let i = count - 1; i >= 0; i -= 1) {
        if (slideTarget(i) < current - 2) {
          scrollToIndex(i);
          return;
        }
      }
    }
  };

  const arrowClass =
    "hidden size-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink shadow-[0_8px_20px_-14px_rgb(26_16_34_/_0.45)] transition-all hover:border-forest/40 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:cursor-default disabled:opacity-35 disabled:hover:border-line disabled:hover:text-ink md:inline-flex";

  return (
    <section
      aria-labelledby={headingId}
      className={cn("border-t border-line bg-paper", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id={headingId}
              className="display-lg max-w-md text-balance text-ink lg:text-[2.9rem]"
            >
              Trusted by organisations across industries.
            </h2>
            {showAboutLink ? (
              <Link
                to="/about"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-brass transition-colors hover:text-forest"
              >
                About our work
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            ) : null}
          </div>
          <div className="lg:col-span-7 lg:pt-2">
            <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Skoorite works as a long-term automation and software partner for businesses,
              nonprofits, and independent operators. From Lagos, we help teams across Nigeria,
              Africa, and international markets replace manual work with dependable systems, and we
              stay involved as those systems grow.
            </p>
          </div>
        </div>

        <div
          className="mt-12 flex items-center gap-3 sm:gap-4 lg:mt-14"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client organisations"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              step(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              step(-1);
            }
          }}
        >
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canScroll.prev}
            aria-label="Previous clients"
            className={arrowClass}
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>

          <div
            ref={trackRef}
            tabIndex={0}
            className="no-scrollbar relative flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:gap-5"
          >
            {clientReferences.map((client) => (
              <div
                key={client.url}
                data-client-slide
                className="flex w-[80%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2.15)] lg:w-[calc((100%-2.5rem)/3.35)]"
              >
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${client.name} — ${client.sector} (opens the client website in a new tab)`}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_22px_44px_-28px_rgb(51_0_103_/_0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  <div className="flex h-44 items-center justify-center px-7 sm:h-48">
                    <img
                      src={client.logo.src}
                      alt={`${client.name} logo`}
                      width={client.logo.width}
                      height={client.logo.height}
                      loading="lazy"
                      decoding="async"
                      className={cn("max-w-full object-contain", client.logo.className)}
                    />
                  </div>
                  <div className="mt-auto px-6 pb-6 text-center">
                    <p className="text-[0.95rem] font-semibold leading-snug text-ink">
                      {client.name}
                    </p>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                      {client.sector}
                    </p>
                  </div>
                </a>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canScroll.next}
            aria-label="Next clients"
            className={arrowClass}
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={!canScroll.prev}
            aria-label="Previous clients"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-forest/40 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <ClientIndicators active={active} onSelect={scrollToIndex} />
          <button
            type="button"
            onClick={() => step(1)}
            disabled={!canScroll.next}
            aria-label="Next clients"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-forest/40 hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
        <div className="mt-6 hidden justify-center md:flex">
          <ClientIndicators active={active} onSelect={scrollToIndex} />
        </div>
      </div>
    </section>
  );
}

function ClientIndicators({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="flex items-center justify-center" aria-label="Choose a client">
      {clientReferences.map((client, idx) => (
        <button
          key={client.url}
          type="button"
          aria-current={active === idx ? "true" : undefined}
          aria-label={`Show ${client.name}`}
          onClick={() => onSelect(idx)}
          className="group inline-flex min-h-11 min-w-9 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:min-w-11"
        >
          <span
            className={cn(
              "h-[3px] rounded-full transition-all duration-300",
              active === idx
                ? "w-9 bg-brass"
                : "w-5 bg-line group-hover:bg-forest/40 sm:w-6",
            )}
          />
        </button>
      ))}
    </div>
  );
}
