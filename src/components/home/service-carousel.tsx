import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "@/data/content";
import { cn } from "@/lib/cn";

export function ServiceCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const getSlides = useCallback(() => {
    const el = trackRef.current;
    if (!el) return [];
    return Array.from(el.querySelectorAll<HTMLElement>("[data-service-slide]"));
  }, []);

  const syncActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const slides = getSlides();
    if (!slides.length) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 2) {
      setActive(slides.length - 1);
      return;
    }
    const scrollLeft = el.scrollLeft;
    let closest = 0;
    let minDist = Infinity;
    slides.forEach((slide, idx) => {
      const target = Math.min(slide.offsetLeft, maxScroll);
      const dist = Math.abs(target - scrollLeft);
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

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const slides = getSlides();
    const clamped = Math.max(0, Math.min(index, slides.length - 1));
    const slide = slides[clamped];
    if (!slide) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = clamped === slides.length - 1 ? maxScroll : Math.min(slide.offsetLeft, maxScroll);
    el.scrollTo({ left: target, behavior: "smooth" });
    setActive(clamped);
  };

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Skoorite services"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") scrollToIndex(active + 1);
        if (e.key === "ArrowLeft") scrollToIndex(active - 1);
      }}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center" role="tablist" aria-label="Select a service">
          {services.map((service, idx) => (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={active === idx}
              aria-label={`Show ${service.title}`}
              onClick={() => scrollToIndex(idx)}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
            >
              <span
                className={cn(
                  "h-2.5 rounded-full transition-all duration-200",
                  active === idx
                    ? "w-8 bg-brass-bright"
                    : "w-2.5 bg-paper/30 group-hover:bg-paper/60",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(active - 1)}
            disabled={active === 0}
            aria-label="Previous service"
            className="inline-flex size-11 items-center justify-center rounded-full border border-paper/20 bg-paper/10 text-paper transition-colors hover:border-brass-bright hover:text-brass-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright disabled:opacity-35"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(active + 1)}
            disabled={active === services.length - 1}
            aria-label="Next service"
            className="inline-flex size-11 items-center justify-center rounded-full border border-paper/20 bg-paper/10 text-paper transition-colors hover:border-brass-bright hover:text-brass-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright disabled:opacity-35"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
      >
        {services.map((service) => (
          <article
            key={service.slug}
            data-service-slide
            className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-paper/10 bg-card text-ink sm:w-[70%] lg:w-[43%]"
          >
            <Link
              to="/solutions/$slug"
              params={{ slug: service.slug }}
              className="group block aspect-[16/10] overflow-hidden bg-ink"
            >
              <img
                src={service.image.src}
                alt={service.image.alt}
                width={service.image.width}
                height={service.image.height}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-2xl text-brass">{service.index}</span>
                <span className="whitespace-nowrap rounded-full bg-paper-2 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-forest">
                  {service.shortTimeline}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl leading-snug text-ink">
                <Link
                  to="/solutions/$slug"
                  params={{ slug: service.slug }}
                  className="hover:text-forest"
                >
                  {service.title}
                </Link>
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-6 text-muted">{service.summary}</p>
              <Link
                to="/solutions/$slug"
                params={{ slug: service.slug }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
              >
                Explore {service.nav.toLowerCase()}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
