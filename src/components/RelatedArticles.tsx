import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types";
import CategoryBadge from "@/components/CategoryBadge";
import PrBadge from "@/components/PrBadge";
import SectionHeading from "@/components/SectionHeading";
import { formatDate } from "@/lib/utils";

interface RelatedArticlesProps {
  articles: Article[];
}

/**
 * Related article cards shown at the bottom of blog detail pages.
 */
export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section className="border-t border-ink-950/5 bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <SectionHeading
          eyebrow="Keep Reading"
          title="Related Articles"
          href="/blog"
          linkLabel="View all"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-ink-950/5 shadow-soft hover:shadow-lift hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {article.isPr ? <PrBadge /> : null}
                  <CategoryBadge category={article.category} />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-ink-950 line-clamp-2 group-hover:text-accent-600 transition-colors">
                  {article.title}
                </h3>
                <p className="mt-auto pt-3 text-xs text-ink-400">
                  {formatDate(article.date)} · {article.readTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
