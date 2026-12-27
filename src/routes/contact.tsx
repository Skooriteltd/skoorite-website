import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, ChevronDown, FileText, Mail, MessageCircle, Phone } from "lucide-react";
import { company, enquiryServiceLabel, getServiceOrChild, phoneTel, products, services, whatsappHref, whatsappLink } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnGhost, btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";
import { submitEnquiry } from "@/lib/submit-enquiry";

type ContactTab = "book" | "brief";
type Search = { service?: string; need?: string; product?: string; tab?: ContactTab };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    service: typeof search.service === "string" ? search.service : undefined,
    need: typeof search.need === "string" ? search.need : undefined,
    product: typeof search.product === "string" ? search.product : undefined,
    tab: search.tab === "book" || search.tab === "brief" ? search.tab : undefined,
  }),
  head: () =>
    pageMeta(
      "Contact Skoorite in Lagos — scope your automation or software project",
      "Book a free 30-minute call with Skoorite in Lagos, send a project brief, call +234 814 467 6666, or start a WhatsApp conversation about workflow automation, AI solutions, or custom software.",
      "/contact",
    ),
  component: ContactPage,
});

type Fields = {
  name: string;
  organisation: string;
  email: string;
  need: string;
  message: string;
};

const contactTabs = [
  { id: "book", label: "Book a 30-Minute Call", shortLabel: "Book a Call", icon: CalendarDays },
  { id: "brief", label: "Send a Project Brief", shortLabel: "Send a Brief", icon: FileText },
] as const satisfies ReadonlyArray<{ id: ContactTab; label: string; shortLabel: string; icon: typeof CalendarDays }>;

const emptyErrors = { name: "", email: "", need: "", message: "" };

function isValidNeed(value?: string): value is string {
  if (!value) return false;
  return (
    value === "unsure" ||
    value === "individual-automation" ||
    Boolean(getServiceOrChild(value))
  );
}

function ContactPage() {
  const search = Route.useSearch();
  const initialService = search.service ?? search.need;
  return <ContactContent key={`${initialService ?? ""}:${search.product ?? ""}:${search.tab ?? ""}`} search={search} />;
}

function ContactContent({ search }: { search: Search }) {
  const product = products.find((item) => item.slug === search.product);
  const rawInitial = search.service ?? search.need;
  const initialNeed = isValidNeed(rawInitial) ? rawInitial : "";

  const [fields, setFields] = useState<Fields>({
    name: "",
    organisation: "",
    email: "",
    need: initialNeed,
    message: "",
  });
  const [errors, setErrors] = useState(emptyErrors);
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [website, setWebsite] = useState("");
  const requestId = useRef<string | null>(null);
  // Explicit ?tab= wins; otherwise deep links that pre-select a service or product open straight on the brief form.
  const arrivedWithContext = Boolean(search.service ?? search.need ?? search.product);
  const initialTab: ContactTab = search.tab ?? (arrivedWithContext ? "brief" : "book");
  const [activeTab, setActiveTab] = useState<ContactTab>(initialTab);
  const [calendarLoaded, setCalendarLoaded] = useState(false);

  useEffect(() => {
    if (activeTab === "book") setCalendarLoaded(true);
  }, [activeTab]);

  const selectedServiceLabel = enquiryServiceLabel(fields.need) ?? "";

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setReady(false);
    setServerError("");
    requestId.current = null;
  }

  function validate() {
    const next = { ...emptyErrors };
    if (fields.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Please enter a valid email address.";
    if (!product && !isValidNeed(fields.need)) next.need = "Please choose the service that best fits your enquiry.";
    if (fields.message.trim().length < 10) next.message = "Please add a short description of what you need (at least 10 characters).";
    setErrors(next);
    return !next.name && !next.email && !next.need && !next.message;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending || !validate()) return;
    setSending(true);
    setServerError("");
    try {
      requestId.current ??= crypto.randomUUID();
      const result = await submitEnquiry({
        data: { ...fields, product: product?.slug ?? "", website, requestId: requestId.current },
      });
      if (result.status === "accepted") {
        setReady(true);
      } else {
        setServerError(
          result.status === "uncertain"
            ? "We could not confirm delivery. You can retry below or message us directly on WhatsApp."
            : "We could not send your enquiry just now. Please try again or reach us on WhatsApp.",
        );
      }
    } catch {
      setServerError("We could not confirm delivery. Please try again or message us directly on WhatsApp.");
    } finally {
      setSending(false);
    }
  }

  const enquiryTopicLabel = selectedServiceLabel || product?.name || "";
  const fallbackWhatsapp = whatsappLink(
    enquiryTopicLabel
      ? `Hello Skoorite. I would like to discuss ${enquiryTopicLabel}.${fields.message.trim() ? ` ${fields.message.trim()}` : ""}`
      : undefined,
  );

  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Book a call or send us a project brief."
        lede="Pick a free 30-minute slot on our calendar, or share the details of what you want to build or automate and we will reply within one working day."
      />

      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div
          role="tablist"
          aria-label="How would you like to get in touch?"
          className="mx-auto grid w-full max-w-xl grid-cols-2 gap-1 rounded-full border border-line bg-card p-1"
        >
          {contactTabs.map((tab) => {
            const selected = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`contact-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`contact-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    const next = tab.id === "book" ? "brief" : "book";
                    setActiveTab(next);
                    document.getElementById(`contact-tab-${next}`)?.focus();
                  }
                }}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-5 ${
                  selected ? "bg-forest text-paper shadow-sm" : "text-ink-soft hover:text-forest"
                }`}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id="contact-panel-book"
          aria-labelledby="contact-tab-book"
          hidden={activeTab !== "book"}
          className="mt-8"
        >
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <div className="flex flex-col gap-3 border-b border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <h2 className="font-display text-2xl text-ink">Book a free 30-minute call</h2>
                <p className="mt-1 text-sm leading-6 text-muted">
                  Choose a time that suits you. We will use the call to understand your workflow and goals.
                </p>
              </div>
              <a
                href={company.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-forest underline decoration-brass/70 underline-offset-4 hover:text-forest-deep"
              >
                Open booking page in new tab
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            {calendarLoaded ? (
              <iframe
                src={`${company.bookingUrl}?embed=true&layout=month_view`}
                title="Book a 30-minute call with Skoorite on Cal.com"
                loading="lazy"
                className="block h-[56rem] w-full border-0 bg-card sm:h-[44rem] lg:h-[42rem]"
              />
            ) : (
              <div className="flex h-[20rem] items-center justify-center text-sm text-muted">Loading calendar…</div>
            )}
          </div>
        </div>

        <div
          role="tabpanel"
          id="contact-panel-brief"
          aria-labelledby="contact-tab-brief"
          hidden={activeTab !== "brief"}
          className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start"
        >
          <div className="overflow-hidden rounded-3xl border border-line bg-card lg:col-span-8">
              {ready ? (
                <div className="p-8 sm:p-10" role="status">
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-paper-2 text-forest">
                    <CheckCircle2 className="size-6" />
                  </div>
                  <p className="kicker mt-5 text-forest">Enquiry received</p>
                  <h2 className="display-md mt-2 text-ink">Thank you, {fields.name.trim()}.</h2>
                  <p className="mt-3 max-w-lg text-muted">
                    Your brief{enquiryTopicLabel ? ` for ${enquiryTopicLabel}` : ""} has been sent to our team. We
                    reply within one working day.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={fallbackWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={btnSolid}
                    >
                      Continue on WhatsApp
                      <ArrowRight className="size-4" />
                    </a>
                    <Link to="/solutions" className={btnGhost}>
                      Explore our services
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="p-6 sm:p-8 lg:p-10">
                  <div className="mb-6 border-b border-line pb-5">
                    <p className="kicker text-forest">Project brief</p>
                    <h2 className="mt-2 font-display text-2xl text-ink">Send us the details</h2>
                  </div>
                  <fieldset disabled={sending} className="space-y-5">
                    {product ? (
                      <p className="rounded-2xl border border-forest/15 bg-paper px-4 py-3 text-sm text-ink-soft">
                        Enquiring about <span className="font-semibold text-ink">{product.name}</span> ({product.sector}).
                      </p>
                    ) : null}

                    <div className="hidden" aria-hidden>
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(event) => setWebsite(event.target.value)}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Your name" htmlFor="name" error={errors.name}>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Full name"
                          value={fields.name}
                          onChange={(event) => update("name", event.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={inputClass}
                        />
                      </Field>

                      <Field label="Organisation or project" htmlFor="organisation" optional>
                        <input
                          id="organisation"
                          name="organisation"
                          type="text"
                          autoComplete="organization"
                          placeholder="Company, team, or solo"
                          value={fields.organisation}
                          onChange={(event) => update("organisation", event.target.value)}
                          className={inputClass}
                        />
                      </Field>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Email address" htmlFor="email" error={errors.email}>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={fields.email}
                          onChange={(event) => update("email", event.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "email-error" : undefined}
                          className={inputClass}
                        />
                      </Field>

                      <Field label="Service" htmlFor="service" optional={Boolean(product)} error={errors.need}>
                        <div className="relative">
                          <select
                            id="service"
                            name="service"
                            value={fields.need}
                            onChange={(event) => update("need", event.target.value)}
                            aria-invalid={Boolean(errors.need)}
                            aria-describedby={errors.need ? "service-error" : undefined}
                            className={`${inputClass} appearance-none pr-10`}
                          >
                            <option value="">Select a service…</option>
                            {services.map((service) => (
                              <optgroup key={service.slug} label={service.title}>
                                <option value={service.slug}>{service.title} (General)</option>
                                {service.children.map((child) => (
                                  <option key={child.slug} value={child.slug}>
                                    {child.title}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                            <optgroup label="Other">
                              <option value="individual-automation">Individual / Personal Automation Build</option>
                              <option value="unsure">General enquiry / Not sure yet</option>
                            </optgroup>
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                            aria-hidden
                          />
                        </div>
                      </Field>
                    </div>

                    <Field label="What are you looking to improve or build?" htmlFor="message" error={errors.message}>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Briefly describe the workflow, bottleneck, or software you have in mind."
                        value={fields.message}
                        onChange={(event) => update("message", event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className={inputClass}
                      />
                    </Field>

                    {serverError ? (
                      <div className="rounded-2xl border border-brass/30 bg-paper px-4 py-3 text-sm text-ink-soft" role="alert">
                        <p>{serverError}</p>
                        <a
                          href={fallbackWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex font-medium text-forest underline"
                        >
                          Send via WhatsApp instead
                        </a>
                      </div>
                    ) : null}

                    <div className="flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs leading-5 text-muted">
                        Used solely to answer your enquiry. See our{" "}
                        <Link to="/privacy" className="font-medium text-forest underline">
                          Privacy Policy
                        </Link>{" "}
                        and{" "}
                        <Link to="/terms" className="font-medium text-forest underline">
                          Terms
                        </Link>
                        .
                      </p>
                      <button type="submit" className={btnSolid}>
                        {sending ? "Sending…" : "Send enquiry"}
                        {sending ? null : <ArrowRight className="size-4" />}
                      </button>
                    </div>
                  </fieldset>
                </form>
              )}
          </div>

          <aside className="rounded-3xl border border-line bg-paper-2/70 p-6 sm:p-8 lg:col-span-4">
            <p className="kicker text-forest">What happens next</p>
            <ol className="mt-4 space-y-4 text-sm leading-6 text-ink-soft">
              <li className="flex gap-3">
                <span className="font-display text-lg font-semibold text-brass">01</span>
                <span>We review your brief and reply within one working day.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-display text-lg font-semibold text-brass">02</span>
                <span>If helpful, we hold a free 30-minute call to map the process.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-display text-lg font-semibold text-brass">03</span>
                <span>You receive a clear written scope, timeline, and fixed-fee proposal.</span>
              </li>
            </ol>
          </aside>
        </div>

        <div
          aria-label="Direct contact details"
          className="mt-8 flex flex-col gap-4 rounded-3xl border border-line bg-card px-6 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="font-display text-xl text-ink">Prefer to reach us directly?</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            <li>
              <a
                href={phoneTel()}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors hover:text-forest"
              >
                <Phone className="size-4 text-brass" aria-hidden="true" />
                Call {company.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors hover:text-forest"
              >
                <Mail className="size-4 text-brass" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 font-medium text-ink transition-colors hover:text-forest"
              >
                <MessageCircle className="size-4 text-forest" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-3.5 py-3 text-sm text-ink outline-none transition-colors focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

function Field({
  label,
  htmlFor,
  error,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      <span>
        {label}
        {optional ? <span className="font-normal text-muted"> · optional</span> : null}
      </span>
      <span className="mt-2 block font-normal">{children}</span>
      {error ? (
        <span id={`${htmlFor}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-brass">
          {error}
        </span>
      ) : null}
    </label>
  );
}
