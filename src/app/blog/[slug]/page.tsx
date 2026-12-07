import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleSidebar from "@/components/ArticleSidebar";
import CategoryBadge from "@/components/CategoryBadge";
import PrBadge from "@/components/PrBadge";
import ReadingProgress from "@/components/ReadingProgress";
import RelatedArticles from "@/components/RelatedArticles";
import {
  articles,
  getArticleBySlug,
} from "@/data/articles";
import { getPublishedPost } from "@/lib/publish/posts-store";
import { getRelatedArticlesWithFallback } from "@/lib/articles";
import { formatDate, renderContent } from "@/lib/utils";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

/**
 * Blog article detail page with hero overlay and two-column layout.
 */
export const dynamic = "force-dynamic";

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    let remote: Record<string, unknown> | null = null;
    try {
      remote = await getPublishedPost(slug);
    } catch {
      remote = null;
    }
    if (!remote || typeof remote.bodyHtml !== "string") notFound();
    return (
      <article className="max-w-3xl mx-auto px-4 py-24">
        <h1 className="font-display text-4xl font-bold mb-6">{String(remote.title || "")}</h1>
        <div className="article-body" dangerouslySetInnerHTML={{ __html: remote.bodyHtml }} />
      </article>
    );
  }

  const related = getRelatedArticlesWithFallback(article, articles);

  return (
    <article>
      <ReadingProgress />
      <header className="relative min-h-[420px] lg:min-h-[480px] flex items-end">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 lg:pb-14 pt-32">
          <nav className="mb-6 animate-fade-in">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors"
            >
              <span aria-hidden="true">&larr;</span> Blog
            </Link>
          </nav>

          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {article.isPr ? <PrBadge onDark size="md" /> : null}
              <CategoryBadge category={article.category} variant="onDark" />
              <time
                dateTime={article.date}
                className="text-sm text-white/60"
              >
                {formatDate(article.date)}
              </time>
              <span className="text-white/30">&middot;</span>
              <span className="text-sm text-white/60">{article.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.12] tracking-tight">
              {article.title}
            </h1>

            <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-2xl">
              {article.excerpt}
            </p>
            {article.isPr ? (
              <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-sm text-white/80 backdrop-blur-sm">
                <PrBadge onDark />
                本記事は広告（PR）を含みます。
              </p>
            ) : null}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="rounded-2xl bg-white border border-ink-950/5 p-6 sm:p-8 lg:p-10 shadow-soft">
              <div
                className="article-body max-w-none"
                dangerouslySetInnerHTML={{
                  __html: renderContent(article.content),
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <ArticleSidebar article={article} />
          </div>
        </div>
      </div>

      <RelatedArticles articles={related} />
    </article>
  );
}
