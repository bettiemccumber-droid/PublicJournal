import type { Article, PaginatedResult } from "@/types";
import { ARTICLES_PER_PAGE } from "@/data/site";

/**
 * Filter articles by category name.
 * @param articles - Source article list
 * @param category - Category filter; "All" returns all articles
 */
export function filterByCategory(
  articles: Article[],
  category: string
): Article[] {
  if (category === "All") return articles;
  return articles.filter((article) => article.category === category);
}

/**
 * Search articles by title, excerpt, tags, and category.
 * @param articles - Source article list
 * @param query - Search query string
 */
export function searchArticles(
  articles: Article[],
  query: string
): Article[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return articles;

  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(normalized) ||
      article.excerpt.toLowerCase().includes(normalized) ||
      article.category.toLowerCase().includes(normalized) ||
      article.tags.some((tag) => tag.toLowerCase().includes(normalized))
  );
}

/**
 * Paginate a list of items.
 * @param items - Full item list
 * @param page - Current page (1-indexed)
 * @param pageSize - Items per page
 */
export function paginate<T>(
  items: T[],
  page: number,
  pageSize: number = ARTICLES_PER_PAGE
): PaginatedResult<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    totalItems,
    totalPages,
    currentPage,
    pageSize,
  };
}

/**
 * Format ISO date string to readable English format.
 * @param dateString - ISO date (YYYY-MM-DD)
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Generate star rating display array.
 * @param rating - Numeric rating out of 5
 */
export function getStarRating(rating: number): boolean[] {
  return Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
}

/**
 * Convert markdown-style content to simple HTML paragraphs.
 * @param content - Plain text / markdown content
 */
export function renderContent(content: string): string {
  return content
    .split("\n\n")
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";

      if (trimmed.startsWith("## ")) {
        return `<h2 class="text-2xl font-display font-bold text-ink-950 mt-10 mb-4">${trimmed.slice(3)}</h2>`;
      }
      if (trimmed.startsWith("### ")) {
        return `<h3 class="text-xl font-semibold text-ink-950 mt-8 mb-3">${trimmed.slice(4)}</h3>`;
      }
      if (trimmed.startsWith("|")) {
        const rows = trimmed.split("\n").filter((r) => !r.includes("---"));
        const tableRows = rows
          .map((row, idx) => {
            const cells = row
              .split("|")
              .filter(Boolean)
              .map((c) => c.trim());
            const tag = idx === 0 ? "th" : "td";
            const cellClass =
              idx === 0
                ? "px-4 py-3 text-left text-sm font-semibold text-ink-950 bg-cream-200"
                : "px-4 py-3 text-sm text-ink-600 border-t border-ink-950/5";
            return `<tr>${cells.map((c) => `<${tag} class="${cellClass}">${c}</${tag}>`).join("")}</tr>`;
          })
          .join("");
        return `<div class="overflow-x-auto my-6 rounded-2xl border border-ink-950/8 shadow-soft"><table class="min-w-full"><tbody>${tableRows}</tbody></table></div>`;
      }
      if (trimmed.startsWith("- ")) {
        const items = trimmed
          .split("\n")
          .map(
            (line) =>
              `<li class="text-ink-600 leading-relaxed">${line.replace(/^- /, "").replace(/\*\*(.*?)\*\*/g, "<strong class='text-ink-950'>$1</strong>")}</li>`
          )
          .join("");
        return `<ul class="list-disc list-inside space-y-2 my-4">${items}</ul>`;
      }
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed
          .split("\n")
          .map(
            (line) =>
              `<li class="text-ink-600 leading-relaxed">${line.replace(/^\d+\.\s/, "").replace(/\*\*(.*?)\*\*/g, "<strong class='text-ink-950'>$1</strong>")}</li>`
          )
          .join("");
        return `<ol class="list-decimal list-inside space-y-2 my-4">${items}</ol>`;
      }

      const html = trimmed
        .replace(/\*\*(.*?)\*\*/g, "<strong class='text-ink-950'>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      return `<p class="text-ink-600 leading-relaxed my-4 text-[1.05rem]">${html}</p>`;
    })
    .join("");
}
