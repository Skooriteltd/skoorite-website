import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { company, phoneTel, products, services, whatsappHref } from "@/data/content";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { organizationJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

const navItems = [
  { label: "Solutions", to: "/solutions" },
  { label: "Products", to: "/products" },
  { label: "How we work", to: "/approach" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function BrandMark({ light = false }: { light?: boolean }) {
  const stroke = light ? "var(--color-paper)" : "var(--color-forest)";
  const iris = light ? "var(--color-paper)" : "var(--color-forest)";
  const pupil = light ? "var(--color-ink)" : "var(--color-pupil)";
  return (
    <span className="inline-flex items-baseline font-logo text-[1.48rem] font-extrabold leading-none tracking-[-0.03em]">
      <span className={light ? "text-paper" : "text-forest"}>Sk</span>
      <svg
        className="mx-[0.02em] inline-block h-[0.7em] w-[1.3em] translate-y-[0.015em]"
        viewBox="0 0 88 46"
        aria-hidden
      >
        <g fill="none" stroke={stroke} strokeWidth="6.4">
          <circle cx="23" cy="23" r="18.8" />
          <circle cx="65" cy="23" r="18.8" />
        </g>
        <circle cx="23" cy="23" r="12.2" fill={iris} />
        <circle cx="65" cy="23" r="12.2" fill={iris} />
        <circle cx="23" cy="23" r="7.4" fill={pupil} />
        <circle cx="65" cy="23" r="7.4" fill={pupil} />
        <circle cx="19.6" cy="19.6" r="2.6" fill="var(--color-white)" />
        <circle cx="61.6" cy="19.6" r="2.6" fill="var(--color-white)" />
        <circle cx="26.4" cy="26.8" r="1.4" fill="var(--color-eye)" />
        <circle cx="68.4" cy="26.8" r="1.4" fill="var(--color-eye)" />
      </svg>
      <span className={light ? "text-paper" : "text-forest"}>Rite</span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" aria-label="Skoorite — home" className="inline-flex min-h-11 items-center">
          <BrandMark />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                  active ? "bg-paper-2 text-forest" : "text-ink-soft hover:text-forest",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={cn(btnSolid, "hidden md:inline-flex")}
          >
            Let&apos;s talk
            <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-ink md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper px-5 pb-6 pt-4 md:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium",
                      active ? "bg-paper-2 text-forest" : "text-ink hover:bg-paper-2/60",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                to="/faq"
                aria-current={pathname === "/faq" ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium",
                  pathname === "/faq" ? "bg-paper-2 text-forest" : "text-ink hover:bg-paper-2/60",
                )}
              >
                FAQ
              </Link>
            </li>
          </ul>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            <Link
              to="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className={btnSolid}
            >
              Let&apos;s talk
              <ArrowRight className="size-4" />
            </Link>
            <a href={phoneTel()} className={btnGhost}>
              Call {company.phone}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to="/" aria-label="Skoorite — home" className="inline-flex min-h-11 items-center">
            <BrandMark light />
          </Link>
          <p className="mt-4 text-sm text-paper/80">
            {company.legal}
            <span className="px-2 text-paper/40">·</span>
            {company.rc}
          </p>
          <p className="mt-2 text-sm text-paper/70">
            {company.place}
            <span className="px-2 text-paper/40">·</span>
            Working across {company.reach}.
          </p>
          <address className="mt-6 space-y-2 text-sm not-italic text-paper/80">
            <p>
              <a className="font-medium text-paper hover:text-brass-bright" href={phoneTel()}>
                {company.phone}
              </a>
            </p>
            <p>
              <a
                className="font-medium text-paper underline decoration-brass-bright underline-offset-4 hover:text-brass-bright"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </p>
            <p>
              <a
                className="font-medium text-paper underline decoration-brass-bright underline-offset-4 hover:text-brass-bright"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </a>
            </p>
            <p className="text-paper/65">{company.social}</p>
          </address>
        </div>
        <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
          <div>
            <p className="kicker text-brass-bright">Company</p>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><Link to="/about" className="hover:text-paper">About</Link></li>
              <li><Link to="/approach" className="hover:text-paper">Our approach</Link></li>
              <li><Link to="/faq" className="hover:text-paper">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-paper">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-paper">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-paper">Terms of use</Link></li>
            </ul>
          </div>
          <div>
            <p className="kicker text-brass-bright">Solutions</p>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><Link to="/solutions" className="font-medium text-paper hover:text-brass-bright">All solutions</Link></li>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to="/solutions/$slug" params={{ slug: service.slug }} className="hover:text-paper">
                    {service.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="kicker text-brass-bright">Products</p>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><Link to="/products" className="font-medium text-paper hover:text-brass-bright">All products</Link></li>
              {products.map((product) => (
                <li key={product.slug}>
                  <Link to="/products/$slug" params={{ slug: product.slug }} className="hover:text-paper">
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {company.legal}. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-paper">Privacy</Link>
            <Link to="/terms" className="hover:text-paper">Terms</Link>
            <span>Automation, AI &amp; custom software for businesses and individuals.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <SiteHeader />
      <JsonLd data={organizationJsonLd} />
      <main id="content">{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageIntro({
  kicker,
  title,
  lede,
  actions,
  compact = false,
}: {
  kicker: string;
  title: string;
  lede: string;
  actions?: ReactNode;
  compact?: boolean;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-paper">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div
        className={cn(
          "relative mx-auto w-full max-w-6xl px-5 sm:px-8",
          compact ? "py-9 sm:py-11" : "py-16 sm:py-20",
        )}
      >
        <p className="kicker text-forest">{kicker}</p>
        <h1 className={cn("display-lg max-w-3xl text-ink", compact ? "mt-2.5" : "mt-4")}>{title}</h1>
        <p className={cn("max-w-2xl text-lg leading-8 text-ink-soft", compact ? "mt-3" : "mt-5")}>{lede}</p>
        {actions ? <div className={cn("flex flex-wrap gap-3", compact ? "mt-4" : "mt-8")}>{actions}</div> : null}
      </div>
    </header>
  );
}

export function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="kicker text-forest">404</p>
      <h1 className="display-lg mt-4 text-ink">That page is not on the map.</h1>
      <p className="mt-4 max-w-lg text-muted">
        The link may be out of date. The work itself is still here — solutions, products and a conversation.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className={btnSolid}>
          Back to the homepage
        </Link>
        <Link to="/solutions" className={btnGhost}>
          Explore solutions
        </Link>
        <Link to="/contact" className={btnGhost}>
          Contact us
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={btnGhost}
        >
          Let&apos;s talk on WhatsApp
        </a>
      </div>
    </div>
  );
}
