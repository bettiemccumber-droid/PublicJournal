import type { Article } from "@/types";
import { sortArticlesByDate } from "@/data/articles";

/**
 * Returns up to three related articles from the same category.
 * @param current - Article being viewed
 * @param all - Full article list
 */
export function getRelatedArticles(
  current: Article,
  all: Article[],
  limit = 3
): Article[] {
  return sortArticlesByDate(
    all.filter(
      (a) => a.slug !== current.slug && a.category === current.category
    )
  ).slice(0, limit);
}

/**
 * Fills related slots with recent articles when same-category matches are insufficient.
 */
export function getRelatedArticlesWithFallback(
  current: Article,
  all: Article[],
  limit = 3
): Article[] {
  const sameCategory = getRelatedArticles(current, all, limit);
  if (sameCategory.length >= limit) return sameCategory;

  const extras = sortArticlesByDate(
    all.filter(
      (a) =>
        a.slug !== current.slug &&
        !sameCategory.some((r) => r.slug === a.slug)
    )
  ).slice(0, limit - sameCategory.length);

  return [...sameCategory, ...extras];
}
