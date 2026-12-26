import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { company, getService, phoneTel, products, services, whatsappHref } from "@/data/content";
import { PageIntro } from "@/components/site/chrome";
import { btnSolid } from "@/components/site/buttons";
import { pageMeta } from "@/lib/seo";
import { submitEnquiry } from "@/lib/submit-enquiry";

type Search = { need?: string; product?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    need: typeof search.need === "string" ? search.need : undefined,
    product: typeof search.product === "string" ? search.product : undefined,
  }),
  head: () =>
    pageMeta(
      "Contact Skoorite in Lagos — scope your automation or software project",
      "Talk to Skoorite in Lagos about workflow automation, AI solutions, or custom software for your business or personal operations. Replies within one working day.",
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

const emptyErrors = { name: "", email: "", need: "", message: "" };

function ContactPage() {
  const search = Route.useSearch();
  return <ContactContent key={`${search.need ?? ""}:${search.product ?? ""}`} search={search} />;
}

function ContactContent({ search }: { search: Search }) {
  const product = products.find((item) => item.slug === search.product);
  const initialNeed =
    search.need === "individual-automation" || services.some((service) => service.slug === search.need)
      ? (search.need ?? "")
      : "";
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

  const needLabel =
    fields.need === "individual-automation"
      ? "Personal workflow or individual build"
      : (getService(fields.need)?.title ?? (fields.need === "unsure" ? "Not sure yet" : "Not specified"));

  const brief = useMemo(() => {
    return [
      `Name: ${fields.name}`,
      `Organisation: ${fields.organisation || "Individual / not specified"}`,
      `Email: ${fields.email}`,
      `Need: ${needLabel}`,
      product ? `Product: ${product.name}` : "",
      "",
      fields.message.trim(),
    ]
      .filter((line, index, all) => line !== "" || all[index - 1] !== "")
      .join("\n");
  }, [fields, needLabel, product]);

  const mailto = `mailto:${company.salesEmail}?subject=${encodeURIComponent(
    `Enquiry from ${fields.name || "a prospective client"}`,
  )}&body=${encodeURIComponent(brief)}`;
  const whatsapp = new URL(whatsappHref);
  whatsapp.searchParams.set("text", brief);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setReady(false);
    setServerError("");
    requestId.current = null;
  }

  function validate() {
    const next = { ...emptyErrors };
    if (fields.name.trim().length < 2) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email so we can reply.";
    if (!fields.message.trim()) next.message = "Tell us briefly how we can help.";
    setErrors(next);
    const firstError = (Object.keys(next) as Array<keyof typeof next>).find((key) => next[key]);
    if (firstError) document.getElementById(firstError)?.focus();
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
            ? "We could not confirm whether your enquiry was sent. Try again without changing it, or contact us below."
            : "We could not send your enquiry. Please try again or contact us below.",
        );
      }
    } catch {
      setServerError(
        "We could not confirm whether your enquiry was sent. Try again without changing it, or contact us below.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageIntro
        kicker="Let's talk"
        title="Scope your automation or software project."
        lede="Tell us what slows your business or personal workflow down, what you want to improve, or what you would like to build. We'll help you find a practical first step."
      />
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="score-rule" />
          <p className="mt-6 text-muted">
            {company.legal} works with businesses, nonprofits, and individual operators from {company.place}, across{" "}
            {company.reach}.
          </p>
          <a
            className="mt-4 inline-flex font-medium text-forest underline decoration-brass underline-offset-4"
            href={`mailto:${company.email}`}
          >
            {company.email}
          </a>
          <p className="mt-3 text-sm text-ink-soft">
            {company.phones.map((phone, index) => (
              <span key={phone}>
                {index > 0 ? " · " : null}
                <a className="font-medium text-ink underline decoration-brass underline-offset-4" href={phoneTel(phone)}>
                  {phone}
                </a>
              </span>
            ))}
          </p>
          <a className={`${btnSolid} mt-6`} href={whatsappHref}>
            Continue on WhatsApp
          </a>
          <div className="mt-8 rounded-2xl border border-line bg-card p-5">
            <p className="kicker text-forest">What happens next</p>
            <ol className="mt-3 space-y-2.5 text-sm text-ink-soft">
              <li>1. We review your message and reply within one working day.</li>
              <li>2. If helpful, we schedule a free 30-minute scoping call to map the workflow.</li>
              <li>3. You receive a clear written scope, timeline, and fixed-fee proposal—no obligation.</li>
            </ol>
          </div>
        </div>
        <div className="lg:col-span-7">
          {ready ? (
            <div className="rounded-3xl border border-line bg-card p-6 sm:p-8" role="status">
              <p className="kicker text-forest">Enquiry submitted</p>
              <h2 className="display-md mt-3 text-ink">Thank you for getting in touch.</h2>
              <p className="mt-3 text-muted">
                Your enquiry has been received. We reply within one working day. You can also reach us directly at{" "}
                {company.salesEmail}.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8">
              <fieldset disabled={sending}>
                {product ? (
                  <p className="mb-5 rounded-2xl bg-paper px-4 py-3 text-sm text-ink-soft">
                    About <span className="font-medium text-ink">{product.name}</span>. {product.summary}
                  </p>
                ) : null}
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" error={errors.name} htmlFor="name">
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={120}
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      value={fields.name}
                      onChange={(event) => update("name", event.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Organisation or project" htmlFor="organisation" optional>
                    <input
                      id="organisation"
                      name="organization"
                      autoComplete="organization"
                      placeholder="Optional — or leave blank"
                      maxLength={160}
                      value={fields.organisation}
                      onChange={(event) => update("organisation", event.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Email" error={errors.email} htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      value={fields.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="What do you need?" error={errors.need} htmlFor="need" optional>
                    <span className="relative block">
                      <select
                        id="need"
                        name="need"
                        aria-invalid={!!errors.need}
                        aria-describedby={errors.need ? "need-error" : undefined}
                        value={fields.need}
                        onChange={(event) => update("need", event.target.value)}
                        className={`${inputClass} appearance-none pr-10`}
                      >
                      <option value="">Select one</option>
                      {services.map((service) => (
                        <option key={service.slug} value={service.slug}>
                          {service.title}
                        </option>
                      ))}
                      <option value="individual-automation">Personal workflow or individual build</option>
                      <option value="unsure">Not sure yet</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
                    </span>
                  </Field>
                </div>
                <div className="mt-5">
                  <Field label="What should we know?" error={errors.message} htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      maxLength={5000}
                      placeholder="Briefly describe the process, problem, or software you want to build."
                      required
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      value={fields.message}
                      onChange={(event) => update("message", event.target.value)}
                      className={inputClass}
                    />
                  </Field>
                </div>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>
                {serverError ? (
                  <div role="alert" className="mt-5 rounded-xl border border-line bg-paper p-4 text-sm text-ink-soft">
                    <p>{serverError}</p>
                    <div className="mt-3 flex flex-wrap gap-4">
                      <a href={mailto} className="font-medium text-forest underline">
                        Email your message
                      </a>
                      <a href={whatsapp.toString()} className="font-medium text-forest underline">
                        Continue on WhatsApp
                      </a>
                    </div>
                  </div>
                ) : null}
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-muted">
                    We use these details only to respond to your enquiry. See our{" "}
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
                  </button>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

const inputClass =
  "w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink outline-none focus-visible:border-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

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
        <span id={`${htmlFor}-error`} role="alert" className="mt-1 block font-normal text-brass">
          {error}
        </span>
      ) : null}
    </label>
  );
}