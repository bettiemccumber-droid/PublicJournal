import type { ArticleCategory } from "@/types";

/**
 * Category badge styling tokens for consistent UI across components.
 */
export const categoryStyles: Record<
  ArticleCategory,
  { badge: string; accent: string; dot: string; overlayDot: string }
> = {
  "Product Recommendations": {
    badge: "bg-teal-50 text-teal-800 border-teal-200/80",
    accent: "from-teal-500/20 to-emerald-500/5",
    dot: "bg-teal-500",
    overlayDot: "bg-teal-400",
  },
  "Platform Recommendations": {
    badge: "bg-violet-50 text-violet-800 border-violet-200/80",
    accent: "from-violet-500/20 to-purple-500/5",
    dot: "bg-violet-500",
    overlayDot: "bg-violet-400",
  },
  "Tech Reviews": {
    badge: "bg-sky-50 text-sky-800 border-sky-200/80",
    accent: "from-sky-500/20 to-blue-500/5",
    dot: "bg-sky-500",
    overlayDot: "bg-sky-400",
  },
  "Guides & Tips": {
    badge: "bg-amber-50 text-amber-900 border-amber-200/80",
    accent: "from-amber-500/20 to-orange-500/5",
    dot: "bg-amber-500",
    overlayDot: "bg-amber-400",
  },
};

/** Short labels for compact overlay badges on image cards. */
export const categoryShortLabels: Record<ArticleCategory, string> = {
  "Product Recommendations": "Products",
  "Platform Recommendations": "Platforms",
  "Tech Reviews": "Tech Reviews",
  "Guides & Tips": "Guides",
};

/**
 * Resolve category styling with fallback for unknown categories.
 */
export function getCategoryStyle(category: string) {
  return (
    categoryStyles[category as ArticleCategory] ?? {
      badge: "bg-stone-50 text-stone-800 border-stone-200/80",
      accent: "from-stone-500/20 to-stone-500/5",
      dot: "bg-stone-500",
      overlayDot: "bg-stone-400",
    }
  );
}

/**
 * Short display label for overlay badges; falls back to full category name.
 */
export function getCategoryShortLabel(category: string): string {
  return (
    categoryShortLabels[category as ArticleCategory] ?? category
  );
}
