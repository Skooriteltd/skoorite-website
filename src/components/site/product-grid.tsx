import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { products } from "@/data/content";

export function ProductGrid() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {products.map((product) => (
        <article
          key={product.slug}
          className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card transition-colors hover:border-forest/30"
        >
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="group block aspect-[16/10] overflow-hidden bg-paper-2"
          >
            <img
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </Link>
          <div className="flex flex-1 flex-col p-6 sm:p-8">
            <p className="kicker text-brass">{product.sector}</p>
            <h2 className="mt-2 font-display text-3xl text-ink">
              <Link to="/products/$slug" params={{ slug: product.slug }} className="hover:text-forest">
                {product.name}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-ink-soft">
              {product.points.slice(0, 3).map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-forest" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline"
              >
                Explore {product.name}
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                search={{ product: product.slug }}
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink"
              >
                Request a demo
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
