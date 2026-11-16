import { Suspense } from "react";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import PublishedNotes from "@/components/PublishedNotes";
import BlogFilters from "@/components/BlogFilters";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import { articles, sortArticlesByDate } from "@/data/articles";
import { ARTICLES_PER_PAGE } from "@/data/site";
import { filterByCategory, paginate, searchArticles } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Browse product reviews, platform comparisons, and expert guides on PublicJournal.",
};

interface BlogPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
    page?: string;
  }>;
}

/**
 * Blog listing with sidebar filters and mixed card layouts.
 */
export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const category = params.category ?? "All";
  const query = params.q ?? "";
  const page = Number(params.page) || 1;

  const filtered = sortArticlesByDate(
    filterByCategory(searchArticles(articles, query), category)
  );
  const result = paginate(filtered, page, ARTICLES_PER_PAGE);
  const showFeaturedLayout = page === 1 && !query && category === "All";
  const [leadArticle, ...gridArticles] = result.items;

  const filterParams: Record<string, string> = {};
  if (category !== "All") filterParams.category = category;
  if (query) filterParams.q = query;

  return (
    <>
      <PageHeader
        variant="default"
        title="The Journal"
        description="In-depth reviews, platform comparisons, and curated recommendations."
      />
      <PublishedNotes />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="lg:hidden mb-8">
          <Suspense fallback={null}>
            <BlogFilters />
          </Suspense>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-white border border-ink-950/5 p-6 shadow-soft">
              <Suspense fallback={null}>
                <BlogFilters />
              </Suspense>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {result.totalItems === 0 ? (
              <div className="text-center py-20 rounded-3xl bg-white border border-ink-950/5 shadow-soft">
                <p className="font-display text-xl font-bold text-ink-950 mb-2">
                  No articles found
                </p>
                <p className="text-ink-400 text-sm">
                  Try adjusting your search or category filter
                </p>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-ink-950/5">
                  <p className="text-sm text-ink-500">
                    <span className="font-semibold text-ink-950">
                      {result.totalItems}
                    </span>{" "}
                    articles
                    {query && (
                      <span>
                        {" "}
                        matching &ldquo;{query}&rdquo;
                      </span>
                    )}
                  </p>
                  <p className="text-xs font-medium text-ink-400 uppercase tracking-wider">
                    Page {result.currentPage} / {result.totalPages}
                  </p>
                </div>

                <div className="space-y-8">
                  {showFeaturedLayout && leadArticle && (
                    <ArticleCard
                      article={leadArticle}
                      variant="featured"
                      index={0}
                    />
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {(showFeaturedLayout ? gridArticles : result.items).map(
                      (article, index) => (
                        <ArticleCard
                          key={article.slug}
                          article={article}
                          variant="default"
                          index={index + 1}
                        />
                      )
                    )}
                  </div>
                </div>

                <Pagination
                  currentPage={result.currentPage}
                  totalPages={result.totalPages}
                  basePath="/blog"
                  searchParams={filterParams}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
