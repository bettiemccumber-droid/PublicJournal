import Link from "next/link";
import type { Article } from "@/types";
import CategoryBadge from "@/components/CategoryBadge";
import SocialLinks from "@/components/SocialLinks";
import { formatDate } from "@/lib/utils";

interface ArticleSidebarProps {
  article: Article;
}

/**
 * Sticky sidebar with author info, metadata, tags, and social links.
 */
export default function ArticleSidebar({ article }: ArticleSidebarProps) {
  return (
    <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl bg-white border border-ink-950/5 p-6 shadow-soft">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-400 mb-4">
          Written by
        </p>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-ink-950 text-cream flex items-center justify-center font-display font-bold text-sm shrink-0">
            {article.author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="font-semibold text-ink-950">{article.author}</p>
            <p className="text-xs text-ink-400">Editor</p>
          </div>
        </div>
        <dl className="space-y-3 text-sm border-t border-ink-950/5 pt-4">
          <div className="flex justify-between gap-4">
            <dt className="text-ink-400">Published</dt>
            <dd className="font-medium text-ink-700 text-right">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ink-400">Read time</dt>
            <dd className="font-medium text-ink-700">{article.readTime}</dd>
          </div>
          <div className="flex justify-between gap-4 items-start">
            <dt className="text-ink-400 shrink-0">Category</dt>
            <dd className="text-right">
              <CategoryBadge category={article.category} />
            </dd>
          </div>
        </dl>
      </div>

      <div className="rounded-2xl bg-white border border-ink-950/5 p-6 shadow-soft">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-400 mb-4">
          Share & Follow
        </p>
        <SocialLinks variant="default" layout="row" />
      </div>

      <div className="rounded-2xl mesh-warm border border-ink-950/5 p-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-400 mb-3">
          Topics
        </p>
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-white text-xs font-medium text-ink-600 border border-ink-950/5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <Link
        href="/blog"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-ink-950/10 text-sm font-semibold text-ink-600 hover:bg-white hover:border-ink-950/15 transition-all"
      >
        &larr; Back to all articles
      </Link>
    </aside>
  );
}
