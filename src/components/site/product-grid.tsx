import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/data/content";

export function ProductGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {products.map((product) => (
        <article
          key={product.slug}
          className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card"
        >
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="group block aspect-[16/9] overflow-hidden bg-paper-2"
          >
            <img
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </Link>
          <div className="flex flex-1 flex-col p-6">
            <p className="kicker text-brass">{product.sector}</p>
            <h2 className="display-md mt-3 text-ink">
              <Link to="/products/$slug" params={{ slug: product.slug }} className="hover:text-forest">
                {product.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm text-ink-soft">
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
              className="mt-5 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-forest hover:underline"
            >
              See {product.name}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
