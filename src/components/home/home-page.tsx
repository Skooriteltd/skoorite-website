import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { clientReferences, company, heroVisual, phoneTel, whatsappHref } from "@/data/content";
import { ProductCarousel } from "@/components/home/product-carousel";
import { ServiceCarousel } from "@/components/home/service-carousel";
import { btnGhost, btnSolid } from "@/components/site/buttons";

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

      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kicker text-forest">Products</p>
              <h2 className="display-lg mt-4 max-w-xl text-ink">
                Focused software for specific industries.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted">
              Swipe through our four software platforms for schools, trucking carriers, trade
              businesses, and dynamic QR operations.
            </p>
          </div>
          <div className="mt-12">
            <ProductCarousel />
          </div>
          <div className="mt-8">
            <Link to="/products" className={btnGhost}>
              Explore all products
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="kicker text-forest">Who we work with</p>
              <h2 className="display-lg mt-4 max-w-2xl text-ink">Selected client organisations.</h2>
            </div>
            <Link
              to="/about"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-forest hover:underline"
            >
              About Skoorite
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-card divide-y divide-line">
            {clientReferences.map((client) => (
              <div
                key={client.url}
                className="flex flex-col gap-3 px-6 py-5 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-xl text-ink">{client.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-brass">
                    {client.sector}
                  </p>
                </div>
                <p className="text-sm leading-6 text-muted lg:col-span-5">{client.summary}</p>
                <div className="lg:col-span-3 lg:text-right">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest hover:underline"
                  >
                    {client.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    <ArrowUpRight className="size-4 shrink-0" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="rounded-3xl border border-line bg-card p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="kicker text-forest">Start with one workflow</p>
                <h2 className="display-lg mt-4 text-ink">Ready to remove the bottlenecks?</h2>
                <p className="mt-4 max-w-xl text-lg text-muted">
                  Tell us which manual process is slowing your team or personal workflow down. We
                  will map the simplest practical fix and send a clear scope.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btnSolid}
                  >
                    Discuss your project
                    <ArrowRight className="size-4" />
                  </a>
                  <Link to="/contact" className={btnGhost}>
                    Send a project brief
                  </Link>
                </div>
                <a
                  href={phoneTel()}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-soft hover:text-forest"
                >
                  <Phone className="size-4 text-brass" />
                  Call {company.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
