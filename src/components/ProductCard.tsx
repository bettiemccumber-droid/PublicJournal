import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

type ProductCardVariant = "default" | "spotlight" | "minimal";

interface ProductCardProps {
  product: Product;
  index?: number;
  variant?: ProductCardVariant;
}

/**
 * Product card with default grid, dark spotlight, and minimal list styles.
 */
export default function ProductCard({
  product,
  index = 0,
  variant = "default",
}: ProductCardProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(product.rating));

  if (variant === "spotlight") {
    return (
      <article
        className="group relative rounded-3xl overflow-hidden bg-ink-950 text-white animate-fade-in-up min-h-[360px]"
        style={{ animationDelay: `${index * 100}ms` }}
      >
        <Link href={`/products/${product.slug}`} className="block h-full">
          <div className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/30" />
          </div>
          <div className="relative h-full flex flex-col justify-end p-6 sm:p-8">
            <span className="inline-flex self-start px-3 py-1 rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold border border-accent-500/30 mb-4">
              Editor&apos;s Pick
            </span>
            <h2 className="font-display text-2xl font-bold group-hover:text-accent-300 transition-colors">
              {product.name}
            </h2>
            <p className="mt-2 text-white/60 text-sm line-clamp-2">
              {product.tagline}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-2xl font-bold text-accent-400">
                {product.price}
              </span>
              <span className="text-sm font-semibold text-white/80 group-hover:text-white inline-flex items-center gap-1">
                Full review <span>&rarr;</span>
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "minimal") {
    return (
      <article
        className="group animate-fade-in-up"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <Link
          href={`/products/${product.slug}`}
          className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-ink-950/5 hover:shadow-lift transition-all duration-300"
        >
          <div className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-cream-200">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="80px"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-ink-400 mb-1">
              {product.category}
            </p>
            <h2 className="font-display font-bold text-ink-950 truncate group-hover:text-accent-600 transition-colors">
              {product.name}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-bold text-accent-600">
                {product.price}
              </span>
              <span className="text-xs text-ink-400">
                {product.rating}/5
              </span>
            </div>
          </div>
          <span className="text-accent-600 opacity-0 group-hover:opacity-100 transition-opacity">
            &rarr;
          </span>
        </Link>
      </article>
    );
  }

  return (
    <article
      className="group bento-cell bg-white animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-[5/4] overflow-hidden bg-cream-200">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full glass-card text-[11px] font-semibold text-ink-700">
              {product.category}
            </span>
          </div>
          <div className="absolute top-4 right-4 px-2.5 py-1 rounded-xl bg-ink-950 text-white text-sm font-bold">
            {product.price}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-0.5 mb-2">
            {stars.map((filled, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 ${filled ? "text-amber-400" : "text-ink-200"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-[11px] text-ink-400 ml-1">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>
          <h2 className="font-display text-lg font-bold text-ink-950 group-hover:text-accent-600 transition-colors">
            {product.name}
          </h2>
          <p className="text-sm text-ink-500 line-clamp-2 mt-1 mb-4">
            {product.tagline}
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent-600 group-hover:gap-2 transition-all">
            View review <span>&rarr;</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
