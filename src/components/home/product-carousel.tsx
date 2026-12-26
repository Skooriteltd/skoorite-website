import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/data/content";
import { cn } from "@/lib/cn";

export function ProductCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const getTargets = useCallback((el: HTMLDivElement) => {
    const slides = Array.from(el.querySelectorAll<HTMLElement>("[data-slide]"));
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const targets = slides.map((slide) => Math.min(Math.max(0, slide.offsetLeft), maxScrollLeft));
    return { slides, targets, maxScrollLeft };
  }, []);

  const updateActive = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const { targets, maxScrollLeft } = getTargets(el);
    if (!targets.length) return;
    if (maxScrollLeft > 0 && el.scrollLeft >= maxScrollLeft - 2) {
      setActive(targets.length - 1);
      return;
    }
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < targets.length; i++) {
      const dist = Math.abs(targets[i] - el.scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closest = i;
      }
    }
    setActive(closest);
  }, [getTargets]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateActive, { passive: true });
    return () => el.removeEventListener("scroll", updateActive);
  }, [updateActive]);

  function scrollToSlide(index: number) {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const { targets } = getTargets(el);
    const targetLeft = targets[clamped] ?? 0;
    el.scrollTo({
      left: targetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
    setActive(clamped);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Skoorite products"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollToSlide(active - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollToSlide(active + 1);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center" role="tablist" aria-label="Select a product">
          {products.map((product, index) => (
            <button
              key={product.slug}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={`Show ${product.name}`}
              onClick={() => scrollToSlide(index)}
              className="group flex h-11 min-w-11 items-center justify-center px-1.5"
            >
              <span
                className={cn(
                  "block h-2.5 rounded-full transition-all",
                  active === index ? "w-8 bg-forest" : "w-2.5 bg-line group-hover:bg-muted",
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={active === 0}
            onClick={() => scrollToSlide(active - 1)}
            aria-label="Previous product"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            disabled={active === products.length - 1}
            onClick={() => scrollToSlide(active + 1)}
            aria-label="Next product"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Products"
        className="no-scrollbar relative mt-4 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
      >
        {products.map((product) => (
          <article
            key={product.slug}
            data-slide
            className="card-shadow flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-line bg-card sm:w-[62%] lg:w-[42%]"
          >
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="group block aspect-[16/9] overflow-hidden bg-paper-2"
            >
              <img
                src={product.image.src}
                alt={product.image.alt}
                width={product.image.width}
                height={product.image.height}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <p className="kicker text-brass">{product.sector}</p>
              <h3 className="mt-2 font-display text-2xl text-ink">
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="hover:text-forest"
                >
                  {product.name}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{product.summary}</p>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-soft">
                {product.points.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:underline"
              >
                Explore {product.name}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
