import Link from "next/link";
import Hero from "@/components/Hero";
import ArticleCard from "@/components/ArticleCard";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { articles, sortArticlesByDate } from "@/data/articles";
import { products } from "@/data/products";
import { siteConfig, articleCategories } from "@/data/site";

const marqueeItems = [
  "Product Reviews",
  "Platform Comparisons",
  "Tech Guides",
  "Honest Ratings",
  "Editor's Picks",
  "Buyer's Guides",
];

/**
 * Landing page with bento grids, marquee, and varied section layouts.
 */
export default function HomePage() {
  const sorted = sortArticlesByDate(articles);
  const [heroArticle, ...restArticles] = sorted;
  const sideArticles = restArticles.slice(0, 2);
  const topProducts = products.slice(0, 3);
  const categories = articleCategories.filter((c) => c !== "All");

  return (
    <>
      <Hero />

      <div className="overflow-hidden border-y border-ink-950/5 bg-ink-950 py-3" aria-hidden="true">
        <div className="flex animate-marquee whitespace-nowrap motion-reduce:animate-none motion-reduce:justify-center">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="mx-8 text-sm font-medium text-white/40 uppercase tracking-[0.2em] flex items-center gap-8"
            >
              {item}
              <span className="text-accent-500">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Editor's Desk"
            title="Featured Stories"
            description="Long-form reviews and comparisons from our editorial team."
            href="/blog"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {heroArticle && (
              <ArticleCard article={heroArticle} variant="featured" index={0} />
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 lg:gap-6">
              {sideArticles.map((article, index) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="default"
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white border-y border-ink-950/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-400 mb-8">
            Browse by topic
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className="group px-5 py-3 rounded-2xl bg-cream border border-ink-950/5 text-sm font-semibold text-ink-700 hover:bg-ink-950 hover:text-cream hover:border-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 mesh-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Tested & Ranked"
            title="Top Product Picks"
            description="Hands-on tested gear we actually use and recommend."
            href="/products"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {topProducts[0] && (
              <div className="md:col-span-7">
                <ProductCard
                  product={topProducts[0]}
                  variant="spotlight"
                  index={0}
                />
              </div>
            )}
            <div className="md:col-span-5 flex flex-col gap-5">
              {topProducts.slice(1).map((product, index) => (
                <ProductCard
                  key={product.slug}
                  product={product}
                  variant="minimal"
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-ink-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-500/20 blur-[100px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Join Us"
            title="Stay Informed. Buy Smarter."
            description={`Join thousands of readers who trust ${siteConfig.name} for unbiased reviews.`}
            align="center"
            dark
          />
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-accent-500 text-white font-semibold hover:bg-accent-400 transition-all duration-300 hover:scale-[1.02] shadow-glow"
            >
              Read the Blog
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass-dark text-white font-semibold hover:bg-white/15 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
