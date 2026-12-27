import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/content";
import { cn } from "@/lib/cn";

type ServiceCardProps = {
  service: Service;
  /** Heading level for the service title. */
  headingLevel?: "h2" | "h3";
  className?: string;
  imageLoading?: "eager" | "lazy";
};

/**
 * A single, seamless service card: full-bleed editorial photograph on top,
 * flush with a calm white body, title, short summary, and a balanced action row
 * with "Learn more" (service page) and "Enquire" (contact form, service preselected).
 */
export function ServiceCard({
  service,
  headingLevel = "h3",
  className,
  imageLoading = "lazy",
}: ServiceCardProps) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white text-ink shadow-[0_18px_40px_-24px_rgb(10_4_16_/_0.55)] ring-1 ring-black/5",
        className,
      )}
    >
      <Link
        to="/solutions/$slug"
        params={{ slug: service.slug }}
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-[16/10] w-full overflow-hidden"
      >
        <img
          src={service.cardImage.src}
          alt=""
          width={service.cardImage.width}
          height={service.cardImage.height}
          loading={imageLoading}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <Heading className="font-display text-2xl leading-snug text-ink">
          <Link
            to="/solutions/$slug"
            params={{ slug: service.slug }}
            className="transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {service.title}
          </Link>
        </Heading>
        <p className="mt-3 text-[0.95rem] leading-7 text-muted">{service.summary}</p>
        {service.children.length ? (
          <div className="mt-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted/80">Includes</p>
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`Services within ${service.title}`}>
              {service.children.map((child) => (
                <li
                  key={child.slug}
                  className="rounded-full bg-paper-2/80 px-2.5 py-1 text-xs leading-5 text-ink/75"
                >
                  {child.shortLabel}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <Link
            to="/solutions/$slug"
            params={{ slug: service.slug }}
            aria-label={`Learn more about ${service.title}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Learn more
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/contact"
            search={{ service: service.slug }}
            aria-label={`Enquire about ${service.title}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-forest/25 px-5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
