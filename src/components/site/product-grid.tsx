import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/content";

export function ProductGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      {products.map((product) => (
        <article
          key={product.slug}
          id={product.slug}
          className="scroll-mt-24 flex flex-col rounded-3xl border border-line bg-card p-5 sm:p-6 lg:col-span-3"
        >
          <p className="kicker text-brass">{product.sector}</p>
          <h2 className="display-md mt-5 text-ink">{product.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft">
            {product.points.map((point) => (
              <li key={point} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brass" aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest"
          >
            See {product.name}
            <ArrowUpRight className="size-4" />
          </Link>
        </article>
      ))}
    </div>
  );
}
