import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { getProduct, products, whatsappLink } from "@/data/content";
import { JsonLd } from "@/components/site/chrome";
import { btnGhost, btnLight, btnLine, btnSolid } from "@/components/site/buttons";
import { absoluteUrl, organizationId, pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/products_/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData ? `${loaderData.name} — ${loaderData.title} | Skoorite` : "Products — Skoorite",
      loaderData?.summary ?? "Software products built by Skoorite.",
      loaderData ? `/products/${loaderData.slug}` : "/products",
    ),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const product = Route.useLoaderData();
  const others = products.filter((item) => item.slug !== product.slug).slice(0, 2);
  const productWhatsapp = whatsappLink(
    `Hello Skoorite. I would like to learn more about ${product.name} (${product.sector}).`,
  );

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          applicationCategory: "BusinessApplication",
          description: product.summary,
          url: absoluteUrl(`/products/${product.slug}`),
          creator: { "@id": organizationId },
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

      <header className="relative overflow-hidden border-b border-line bg-paper">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker text-forest">
              <Link to="/products" className="hover:underline">
                Products
              </Link>
              <span className="px-2 text-line">/</span>
              {product.sector}
            </p>
            <h1 className="display-lg mt-4 text-ink">{product.name}</h1>
            <p className="mt-4 font-display text-2xl leading-snug text-ink-soft">{product.headline}</p>
            <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{product.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={productWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={btnSolid}
              >
                Discuss {product.name}
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ product: product.slug }} className={btnGhost}>
                Request a demo
              </Link>
              {product.site ? (
                <a
                  href={product.site}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnGhost}
                >
                  Visit site
                  <ArrowUpRight className="size-4" />
                </a>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="card-shadow overflow-hidden rounded-3xl border border-line bg-paper-2">
              <img
                src={product.image.src}
                alt={product.image.alt}
                width={product.image.width}
                height={product.image.height}
                loading="eager"
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-line bg-paper-2/60">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-12 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="kicker text-forest">Who it is built for</p>
            <p className="mt-3 text-base leading-7 text-ink-soft">{product.audience}</p>
          </div>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <p className="kicker text-brass">The problem it solves</p>
            <p className="mt-3 text-base leading-7 text-ink-soft">{product.problem}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker text-forest">Core capabilities</p>
            <h2 className="display-md mt-3 text-ink">Designed for day-to-day operations.</h2>
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-soft">
              {product.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-forest" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {product.modules.map((mod) => (
              <div key={mod.title} className="rounded-3xl border border-line bg-card p-6">
                <h3 className="font-display text-xl text-ink">{mod.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-muted">{mod.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
          <p className="kicker text-forest">Getting started</p>
          <h2 className="display-md mt-3 text-ink">How teams roll out {product.name}.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {product.starts.map((item, idx) => (
              <div key={item.title} className="rounded-3xl border border-line bg-card p-6">
                <span className="font-display text-2xl text-brass">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
          <p className="kicker text-forest">Common question</p>
          <h2 className="mt-3 font-display text-2xl text-ink">{product.question}</h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{product.answer}</p>
        </div>

        <section className="mt-14 rounded-3xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="kicker text-brass-bright">See it in action</p>
              <h2 className="display-md mt-3 text-paper">Want a walkthrough of {product.name}?</h2>
              <p className="mt-3 max-w-xl text-paper/80">
                Chat with us on WhatsApp for a quick overview, or book a tailored demo for your organisation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={productWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={btnLight}
              >
                Discuss on WhatsApp
                <ArrowRight className="size-4" />
              </a>
              <Link to="/contact" search={{ product: product.slug }} className={btnLine}>
                Request a demo
              </Link>
            </div>
          </div>
        </section>

        <div className="mt-14 border-t border-line pt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl text-ink">More Skoorite products</h2>
            <Link to="/products" className="text-sm font-medium text-forest hover:underline">
              All products
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                to="/products/$slug"
                params={{ slug: item.slug }}
                className="group flex flex-col justify-between rounded-3xl border border-line bg-card p-6 transition-colors hover:border-forest/40"
              >
                <div>
                  <p className="kicker text-brass">{item.sector}</p>
                  <h3 className="mt-2 font-display text-xl text-ink group-hover:text-forest">{item.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                  Explore {item.name}
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
