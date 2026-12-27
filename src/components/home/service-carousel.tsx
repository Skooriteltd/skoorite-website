import { useCallback, useEffect, useRef, useState } from "react";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { services } from "@/data/content";
import { ServiceCard } from "@/components/site/service-card";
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
    const target =
      clamped === slides.length - 1 ? maxScroll : Math.min(slide.offsetLeft, maxScroll);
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
      <div
        ref={trackRef}
        tabIndex={0}
        className="no-scrollbar relative flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
      >
        {services.map((service, idx) => (
          <div
            key={service.slug}
            data-service-slide
            className="flex w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[calc((100%-2.5rem)/2.35)]"
          >
            <ServiceCard
              service={service}
              imageLoading={idx < 3 ? "eager" : "lazy"}
              className="w-full"
            />
          </div>
        ))}
      </div>
      <div className="mt-7 flex items-center justify-between gap-4 max-sm:pr-16">
        <div className="flex items-center" role="tablist" aria-label="Select a service">
          {services.map((service, idx) => (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={active === idx}
              aria-label={`Show ${service.title}`}
              onClick={() => scrollToIndex(idx)}
              className="group inline-flex min-h-11 min-w-9 items-center justify-center rounded-full sm:min-w-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-bright"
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
    </div>
  );
}
