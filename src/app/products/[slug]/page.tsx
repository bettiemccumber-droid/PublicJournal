import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} Review`,
    description: product.description,
    openGraph: {
      title: `${product.name} Review`,
      description: product.description,
      type: "website",
      images: [{ url: product.image, alt: product.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} Review`,
      description: product.description,
      images: [product.image],
    },
  };
}

/**
 * Product detail page with split hero and sticky sidebar.
 */
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="pb-20">
      <div className="mesh-warm border-b border-ink-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center animate-fade-in-up">
            <div className="relative">
              <div className="absolute -inset-4 bg-accent-500/10 rounded-[2rem] blur-2xl" />
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-lift bg-white border border-ink-950/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            <div>
              <span className="inline-flex px-3 py-1 rounded-full bg-ink-950 text-cream text-[11px] font-semibold uppercase tracking-wider mb-5">
                {product.category}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink-950 tracking-tight mb-3">
                {product.name}
              </h1>
              <p className="text-xl text-ink-500 mb-6">{product.tagline}</p>

              <div className="flex items-center gap-2 mb-6 p-4 rounded-2xl bg-white border border-ink-950/5 shadow-soft w-fit">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(product.rating)
                        ? "text-amber-400"
                        : "text-ink-200"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm font-semibold text-ink-700 ml-1">
                  {product.rating}/5
                </span>
                <span className="text-sm text-ink-400">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              <p className="font-display text-4xl font-bold text-accent-600 mb-6">
                {product.price}
              </p>
              <p className="text-ink-600 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section className="animate-fade-in-up">
              <h2 className="font-display text-2xl font-bold text-ink-950 mb-6 flex items-center gap-3">
                <span className="w-1 h-8 rounded-full bg-accent-500" />
                Overview
              </h2>
              <div className="text-ink-600 leading-relaxed space-y-4 text-[1.05rem]">
                {product.longDescription.split("\n\n").map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-ink-950 mb-6 flex items-center gap-3">
                <span className="w-1 h-8 rounded-full bg-sage-500" />
                Gallery
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {product.gallery.map((img, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-all duration-300 ${
                      idx === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} photo ${idx + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 640px) 33vw, 25vw"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-white border border-ink-950/5 p-6 shadow-soft">
              <h3 className="font-display font-bold text-ink-950 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Pros
              </h3>
              <ul className="space-y-3">
                {product.pros.map((pro, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-ink-600 flex items-start gap-2.5"
                  >
                    <svg
                      className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-ink-950/5 p-6 shadow-soft">
              <h3 className="font-display font-bold text-ink-950 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-400" />
                Cons
              </h3>
              <ul className="space-y-3">
                {product.cons.map((con, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-ink-600 flex items-start gap-2.5"
                  >
                    <svg
                      className="w-4 h-4 text-accent-400 mt-0.5 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    {con}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl mesh-dark text-white p-6 shadow-lift">
              <h3 className="font-display text-lg font-bold mb-3">
                Our Verdict
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                {product.verdict}
              </p>
            </div>

            {product.affiliateNote && (
              <p className="text-xs text-ink-400 italic px-2">
                {product.affiliateNote}
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-ink-950/5">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 hover:text-accent-600 transition-colors link-underline"
          >
            &larr; Back to all products
          </Link>
        </div>
      </div>
    </div>
  );
}
