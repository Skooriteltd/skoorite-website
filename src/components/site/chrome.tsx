import { useId, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Menu, X } from "lucide-react";
import { company, phoneTel, products, services, whatsappHref } from "@/data/content";
import { organizationJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { btnGhost, btnSolid } from "@/components/site/buttons";

const navLinks = [
  { label: "Solutions", to: "/solutions" },
  { label: "Products", to: "/products" },
  { label: "Our approach", to: "/approach" },
  { label: "About", to: "/about" },
] as const;

function Eyes({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 70 36" className={className} aria-hidden>
      <Eye cx={17} clipId={`${id}-l`} />
      <Eye cx={53} clipId={`${id}-r`} />
    </svg>
  );
}

function Eye({ cx, clipId }: { cx: number; clipId: string }) {
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <circle cx={cx} cy={18} r={11.4} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={18} r={15} fill="var(--color-white)" stroke="var(--color-eye)" strokeWidth={3.3} />
      <g clipPath={`url(#${clipId})`}>
        <circle cx={cx - 4.4} cy={22.4} r={9} fill="var(--color-pupil)" />
      </g>
      <circle cx={cx + 5.4} cy={12.4} r={1.7} fill="var(--color-eye)" />
    </g>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <Link
      to="/"
      aria-label="SkOORite home"
      className={cn(
        "inline-flex items-center rounded-lg leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest",
        tone === "light" ? "text-paper" : "text-forest",
      )}
    >
      <span className="font-logo text-xl font-extrabold tracking-tight sm:text-2xl">Sk</span>
      <Eyes className="mx-px h-6 w-10 sm:h-7 sm:w-12" />
      <span className="font-logo text-xl font-extrabold tracking-tight sm:text-2xl">Rite</span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium text-ink-soft hover:text-ink",
                (pathname === item.to || pathname.startsWith(`${item.to}/`)) && "bg-paper-2 text-ink",
              )}
              aria-current={pathname === item.to ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className={cn(btnSolid, "h-10 px-4 text-sm")}>
            Let's talk
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[70] bg-ink/40" />
              <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-sm flex-col overflow-y-auto bg-paper p-6 outline-none">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-display text-2xl text-ink">Menu</Dialog.Title>
                  <Dialog.Close className="grid size-11 place-items-center rounded-full border border-line" aria-label="Close menu">
                    <X className="size-5" />
                  </Dialog.Close>
                </div>
                <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
                  {navLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className={cn("rounded-xl px-3 py-3 text-lg text-ink hover:bg-paper-2", (pathname === item.to || pathname.startsWith(`${item.to}/`)) && "bg-paper-2 font-medium")}
                      aria-current={pathname === item.to ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link to="/faq" onClick={() => setOpen(false)} className={cn("rounded-xl px-3 py-3 text-lg text-ink hover:bg-paper-2", pathname === "/faq" && "bg-paper-2 font-medium")} aria-current={pathname === "/faq" ? "page" : undefined}>
                    FAQ
                  </Link>
                  <Link to="/contact" onClick={() => setOpen(false)} className={cn(btnSolid, "mt-4")}>
                    Let's talk
                    <ArrowRight className="size-4" />
                  </Link>
                </nav>
                <p className="mt-auto pt-8 text-sm text-muted">
                  {company.categories}
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Logo tone="light" />
          <p className="mt-3 font-display text-2xl text-brass-bright">{company.tagline}</p>
          <p className="mt-4 text-sm text-paper/75">
            {company.legal}
            <span className="px-2 text-paper/40">·</span>
            {company.rc}
          </p>
          <p className="mt-6 text-sm text-paper/70">
            {company.place}
            <span className="px-2 text-paper/40">·</span>
            Working across {company.reach}.
          </p>
          <address className="mt-6 space-y-2 text-sm not-italic text-paper/80">
            <p>
              {company.phones.map((phone, index) => (
                <span key={phone}>
                  {index > 0 ? "  ·  " : null}
                  <a className="hover:text-paper" href={phoneTel(phone)}>
                    {phone}
                  </a>
                </span>
              ))}
            </p>
            <p>
              <a className="font-medium text-paper underline decoration-brass-bright underline-offset-4" href={whatsappHref}>
                WhatsApp
              </a>
            </p>
            <p>
              <a className="font-medium text-paper underline decoration-brass-bright underline-offset-4" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <p>{company.social}</p>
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
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: service.slug }}
                    className="hover:text-paper"
                  >
                    {service.nav}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/solutions" className="hover:text-paper">
                  All solutions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="kicker text-brass-bright">Products</p>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link to="/products/$slug" params={{ slug: product.slug }} className="hover:text-paper">
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="hover:text-paper">
                  All products
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-paper/55 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {company.legal}. {company.rc}.</p>
          <p className="flex flex-wrap items-center gap-4">
            <Link to="/faq" className="hover:text-paper">FAQ</Link>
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
}: {
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="kicker text-forest">{kicker}</p>
        <h1 className="display-lg mt-4 max-w-3xl text-ink">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{lede}</p>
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
        <Link to="/contact" className={btnGhost}>
          Let's talk
        </Link>
      </div>
    </div>
  );
}
