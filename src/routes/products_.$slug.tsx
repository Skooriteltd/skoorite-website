import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { company, getProduct, products } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnLight, btnSolid } from "@/components/site/buttons";
import { absoluteUrl, organizationId, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/products_/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData ? `${loaderData.name} — ${loaderData.sector} by Skoorite` : "Products — Skoorite",
      loaderData?.summary ?? "Skoorite products.",
      loaderData ? `/products/${loaderData.slug}` : "/products",
    ),
  component: ProductPage,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const index = products.findIndex((item) => item.slug === product.slug);
  const next = products[(index + 1) % products.length];

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: product.answer,
          url: absoluteUrl(`/products/${product.slug}`),
          provider: { "@id": organizationId },
          publisher: { "@type": "Organization", name: company.legal },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Skoorite", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name: "Products", item: absoluteUrl("/products") },
            { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(`/products/${product.slug}`) },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: product.question,
              acceptedAnswer: { "@type": "Answer", text: product.answer },
            },
          ],
        }}
      />
      <header className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker text-forest">
              <Link to="/products" className="hover:underline">
                Products
              </Link>
              <span className="px-2 text-line">/</span>
              {product.name}
            </p>
            <h1 className="display-lg mt-4 text-ink">{product.name}</h1>
            <p className="mt-4 max-w-2xl font-display text-2xl leading-snug text-ink sm:text-3xl">{product.headline}</p>
            <p className="mt-5 max-w-2xl text-lg text-ink-soft">{product.lede}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact" search={{ product: product.slug }} className={btnSolid}>
                {product.cta}
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/approach" className={btnGhost}>
                How we work
              </Link>
            </div>
            {product.site ? (
              <p className="mt-4 text-sm text-muted">
                The product also lives at{" "}
                <a className="font-medium text-forest underline decoration-brass underline-offset-4" href={product.site}>
                  {product.site.replace("https://", "")}
                </a>
                .
              </p>
            ) : null}
          </div>
          <aside className="space-y-5 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-line bg-paper-2">
              <img
                src={product.image.src}
                alt={product.image.alt}
                width={product.image.width}
                height={product.image.height}
                loading="eager"
                className="aspect-[16/9] h-full w-full object-cover"
              />
            </div>
            <div className="rounded-3xl border border-line bg-card p-6">
              <p className="kicker text-brass">Who it is for</p>
              <p className="mt-3 font-display text-2xl text-ink">{product.audience}</p>
              <p className="mt-4 text-sm text-muted">A Skoorite product. {company.tagline}</p>
            </div>
          </aside>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <h2 className="display-md max-w-3xl text-ink">{product.problem}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {product.modules.map((item) => (
            <article key={item.title} className="rounded-3xl border border-line bg-card p-6">
              <h3 className="font-display text-2xl text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>

      <section id="start" className="border-y border-line bg-paper-2/60">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <p className="kicker text-forest">How it starts</p>
          <ol className="mt-8 grid gap-8 lg:grid-cols-3">
            {product.starts.map((step, stepIndex) => (
              <li key={step.title}>
                <span className="font-display text-2xl text-brass">0{stepIndex + 1}</span>
                <h2 className="mt-3 font-display text-2xl text-ink">{step.title}</h2>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line" aria-labelledby="product-question">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <h2 id="product-question" className="font-display text-3xl text-ink lg:col-span-5">
            {product.question}
          </h2>
          <p className="text-muted lg:col-span-7">{product.answer}</p>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <section className="rounded-3xl bg-forest px-6 py-8 text-paper sm:px-8">
          <p className="kicker text-brass-bright">From this page</p>
          <h2 className="mt-3 font-display text-3xl">{product.cta}</h2>
          <p className="mt-3 text-paper/80">
            Send us a note about what you would like to explore, and we’ll follow up from {company.salesEmail}.
          </p>
          <Link to="/contact" search={{ product: product.slug }} className={btnLight + " mt-6"}>
            {product.cta}
            <ArrowRight className="size-4" />
          </Link>
        </section>
        <section className="rounded-3xl border border-line bg-card px-6 py-8 sm:px-8">
          <p className="kicker text-forest">Part of Skoorite</p>
          <h2 className="mt-3 font-display text-3xl text-ink">The company behind {product.name}.</h2>
          <p className="mt-3 text-muted">
            Skoorite builds the product and the custom work around it. If {product.name} is the wrong shape, the conversation can still start here.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link to="/about" className={btnGhost}>
              About Skoorite
            </Link>
            <Link to="/solutions" className={btnGhost}>
              Client solutions
            </Link>
          </div>
        </section>
      </div>

      {next ? (
        <div className="border-t border-line">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm text-muted">Next product</p>
            <Link to="/products/$slug" params={{ slug: next.slug }} className="inline-flex items-center gap-2 font-display text-2xl text-ink hover:text-forest">
              {next.name}
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </div>
      ) : null}
    </article>
  );
}
