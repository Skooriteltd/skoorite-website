import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { company, heroVisual, whatsappHref, whatsappLink } from "@/data/content";
import { ProductShowcase } from "@/components/home/product-showcase";
import { ServiceCarousel } from "@/components/home/service-carousel";
import { ClientsShowcase } from "@/components/site/clients-showcase";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { ConnectExpertCta } from "@/components/site/connect-expert-cta";

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-14 pt-8 sm:px-8 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <p className="kicker rise text-forest">{company.categories}</p>
            <h1 className="display-xl rise mt-4 text-ink" style={{ animationDelay: "80ms" }}>
              Cut the manual work{" "}
              <span className="mt-1 block italic text-forest">that slows your business down.</span>
            </h1>
            <p
              className="rise mt-5 max-w-xl text-lg text-ink-soft"
              style={{ animationDelay: "160ms" }}
            >
              Skoorite designs and builds workflow automation, practical AI, and custom software for
              businesses and individuals in Lagos and beyond. Start with one process that costs you
              time, fix it, and hand it over so you can run it.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "220ms" }}>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={btnSolid}>
                Discuss your project
                <ArrowRight className="size-4" />
              </a>
              <a href="#services" className={btnGhost}>
                Explore our services
              </a>
            </div>
          </div>
          <aside className="rise lg:col-span-6" style={{ animationDelay: "160ms" }}>
            <div className="card-shadow overflow-hidden rounded-3xl border border-line bg-ink">
              <div className="aspect-[4/3] overflow-hidden bg-ink">
                <img
                  src={heroVisual.src}
                  alt={heroVisual.alt}
                  width={heroVisual.width}
                  height={heroVisual.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="services" className="bg-ink text-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="display-lg text-balance lg:whitespace-nowrap lg:text-[2.75rem] xl:text-[3.15rem]">
              Services built around real operational bottlenecks.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-center text-base leading-7 text-paper/75 sm:text-lg">
              Browse our six core services. Open any card for workflows, deliverables, and typical
              timelines.
            </p>
          </div>

          <div className="mt-12">
            <ServiceCarousel />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 pt-6">
            <Link
              to="/approach"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-paper/80 hover:text-paper"
            >
              See how we scope &amp; deliver projects
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brass-bright hover:underline"
            >
              Compare all six services
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="products-heading" className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-6">
              <h2 id="products-heading" className="display-lg text-balance text-ink lg:text-[2.9rem]">
                <span className="block text-forest">Intelligent software</span>
                <span className="block">built to run real operations.</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                Schoolplex, Haulpad, Virtuemint and Sleet automate daily workflows and turn
                operational data into clear, actionable insight — helping teams save time, cut waste
                and make faster decisions.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappLink("Hello Skoorite, I'd like to discuss a software product or project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnSolid}
                >
                  Discuss your project
                  <ArrowRight className="size-4" aria-hidden />
                </a>
                <Link
                  to="/products"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-brass transition-colors hover:text-forest"
                >
                  Explore all products
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12">
            <ProductShowcase />
          </div>
        </div>
      </section>

      <ClientsShowcase />

      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <ConnectExpertCta />
        </div>
      </section>
    </>
  );
}
