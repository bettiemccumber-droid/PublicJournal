import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types";
import CategoryBadge from "@/components/CategoryBadge";
import PrBadge from "@/components/PrBadge";
import { getCategoryStyle } from "@/lib/design";
import { formatDate } from "@/lib/utils";

type ArticleCardVariant = "default" | "featured" | "horizontal" | "compact";

interface ArticleCardProps {
  article: Article;
  index?: number;
  variant?: ArticleCardVariant;
}

/**
 * Blog article card with multiple layout variants for visual diversity.
 */
export default function ArticleCard({
  article,
  index = 0,
  variant = "default",
}: ArticleCardProps) {
  const style = getCategoryStyle(article.category);

  if (variant === "featured") {
    return (
      <article
        className="group bento-cell lg:row-span-2 relative min-h-[420px] animate-fade-in-up"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <Link href={`/blog/${article.slug}`} className="block h-full">
          <div className="absolute inset-0">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent`}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-br ${style.accent} opacity-40 mix-blend-overlay`}
            />
          </div>
          <div className="relative h-full flex flex-col justify-end p-6 sm:p-8">
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center gap-2">
              {article.isPr ? <PrBadge onDark size="md" /> : null}
              <CategoryBadge category={article.category} size="md" variant="overlay" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight group-hover:text-accent-200 transition-colors">
              {article.title}
            </h2>
            <p className="mt-3 text-white/70 line-clamp-2 max-w-lg">
              {article.excerpt}
            </p>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/50">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span>&middot;</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article
        className="group bento-cell bg-white animate-fade-in-up col-span-full"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <Link
          href={`/blog/${article.slug}`}
          className="grid grid-cols-1 md:grid-cols-5 gap-0"
        >
          <div className="relative md:col-span-2 aspect-[16/10] md:aspect-auto md:min-h-[220px]">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <div className="md:col-span-3 p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              {article.isPr ? <PrBadge /> : null}
              <CategoryBadge category={article.category} />
            </div>
            <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-ink-950 group-hover:text-accent-600 transition-colors line-clamp-2">
              {article.title}
            </h2>
            <p className="mt-2 text-ink-500 text-sm leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-ink-400">
                {formatDate(article.date)} · {article.readTime}
              </span>
              <span className="text-sm font-semibold text-accent-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                Read <span>&rarr;</span>
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article
        className="group animate-fade-in-up"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <Link
          href={`/blog/${article.slug}`}
          className="flex gap-4 p-4 rounded-2xl bg-white border border-ink-950/5 hover:shadow-lift hover:border-ink-950/10 transition-all duration-300"
        >
          <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="96px"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {article.isPr ? <PrBadge /> : null}
              <CategoryBadge category={article.category} />
            </div>
            <h2 className="mt-2 font-display text-base font-bold text-ink-950 line-clamp-2 group-hover:text-accent-600 transition-colors">
              {article.title}
            </h2>
            <p className="mt-1 text-xs text-ink-400">
              {formatDate(article.date)}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article
      className="group bento-cell bg-white animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <Link href={`/blog/${article.slug}`} className="block h-full">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-x-0 top-0 z-10 p-3 sm:p-4 bg-gradient-to-b from-ink-950/50 to-transparent pointer-events-none">
            <div className="flex flex-wrap items-center gap-2">
              {article.isPr ? <PrBadge onDark /> : null}
              <CategoryBadge category={article.category} variant="overlay" />
            </div>
          </div>
          <div
            className={`absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t ${style.accent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-ink-400 mb-3">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span className={`w-1 h-1 rounded-full ${style.dot}`} />
            <span>{article.readTime}</span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink-950 mb-2 group-hover:text-accent-600 transition-colors line-clamp-2">
            {article.title}
          </h2>
          <p className="text-ink-500 text-sm leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
