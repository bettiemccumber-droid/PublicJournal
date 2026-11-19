"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import { articleCategories } from "@/data/site";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

/**
 * Blog search and category filter controls with debounced search.
 */
export default function BlogFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentCategory = searchParams.get("category") ?? "All";
  const currentQuery = searchParams.get("q") ?? "";
  const [searchValue, setSearchValue] = useState(currentQuery);

  useEffect(() => {
    setSearchValue(currentQuery);
  }, [currentQuery]);

  const updateFilters = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value && value !== "All") {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      });

      params.delete("page");

      startTransition(() => {
        const query = params.toString();
        router.push(query ? `/blog?${query}` : "/blog");
      });
    },
    [router, searchParams]
  );

  const debouncedSearch = useDebouncedCallback((value: string) => {
    updateFilters({ q: value });
  }, 320);

  return (
    <div
      className={`space-y-6 transition-opacity duration-200 ${
        isPending ? "opacity-60" : "opacity-100"
      }`}
      aria-busy={isPending}
    >
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-300 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="search"
          placeholder="Search articles..."
          value={searchValue}
          onChange={(e) => {
            const value = e.target.value;
            setSearchValue(value);
            debouncedSearch(value);
          }}
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-ink-950/8 bg-white text-ink-950 placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500/30 transition-all shadow-soft"
          aria-label="Search articles"
        />
      </div>

      <div>
        <p
          id="category-filter-label"
          className="text-[11px] font-semibold uppercase tracking-widest text-ink-400 mb-3"
        >
          Filter by category
        </p>
        <div
          className="flex flex-wrap lg:flex-col gap-2"
          role="group"
          aria-labelledby="category-filter-label"
        >
          {articleCategories.map((category) => {
            const isActive = currentCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => updateFilters({ category })}
                aria-pressed={isActive}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all duration-300 ${
                  isActive
                    ? "bg-ink-950 text-cream shadow-lift"
                    : "bg-white text-ink-600 border border-ink-950/5 hover:border-accent-500/30 hover:text-accent-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
