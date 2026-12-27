import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { company, phoneTel, whatsappLink } from "@/data/content";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { cn } from "@/lib/cn";

const defaultCopy =
  "Tell us which manual process is slowing your team or personal workflow down. We will map the simplest practical fix and send a clear scope.";

type ConnectExpertCtaProps = {
  /** Pre-selects this service (category or child slug) on the contact form. */
  serviceSlug?: string;
  /** Pre-fills the WhatsApp message with this service name. */
  serviceTitle?: string;
  /** Pre-selects this product on the contact form (product pages). */
  productSlug?: string;
  /** Optional custom paragraph; defaults to the standard workflow copy. */
  copy?: string;
  className?: string;
};

/**
 * Shared "Connect with an Expert" closing section: copy and actions on the left,
 * expert portrait on the right. Rendered on the homepage and every inner page except /contact.
 */
export function ConnectExpertCta({
  serviceSlug,
  serviceTitle,
  productSlug,
  copy = defaultCopy,
  className,
}: ConnectExpertCtaProps) {
  const whatsappHref = serviceTitle
    ? whatsappLink(`Hello Skoorite. I would like to discuss ${serviceTitle} for my project.`)
    : whatsappLink();
  const contactSearch = serviceSlug
    ? { service: serviceSlug }
    : productSlug
      ? { product: productSlug }
      : { tab: "brief" as const };

  return (
    <section
      aria-labelledby="connect-expert-heading"
      data-connect-expert
      className={cn("grid gap-5 lg:grid-cols-12", className)}
    >
      <div className="flex flex-col justify-center rounded-3xl border border-line bg-card p-8 sm:p-10 lg:col-span-8 lg:p-12">
        <h2 id="connect-expert-heading" className="display-lg text-ink">
          Connect with an Expert
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-muted">{copy}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={company.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={btnSolid}
          >
            Book a Call
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <Link to="/contact" search={contactSearch} className={btnGhost}>
            Send a Brief
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <a
            href={phoneTel()}
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink-soft transition-colors hover:text-forest"
          >
            <Phone className="size-4 text-brass" aria-hidden="true" />
            Call {company.phone}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-medium text-ink-soft transition-colors hover:text-forest"
          >
            <MessageCircle className="size-4 text-forest" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="relative flex aspect-[4/5] max-h-[32rem] items-end justify-center overflow-hidden rounded-3xl border border-line bg-[#f3efec] sm:aspect-[5/4] md:aspect-[3/2] lg:col-span-4 lg:aspect-auto lg:max-h-none">
        <img
          src="/images/connect-expert.webp"
          alt="A Skoorite consultant ready to talk through your project"
          width={864}
          height={1152}
          loading="lazy"
          decoding="async"
          className="h-full w-auto max-w-full object-contain object-bottom max-lg:[mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)] lg:absolute lg:inset-0 lg:h-full lg:w-full lg:max-w-none lg:object-cover lg:object-top"
        />
      </div>
    </section>
  );
}
