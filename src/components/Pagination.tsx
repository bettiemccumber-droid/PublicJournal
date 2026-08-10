import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string>;
}

/**
 * Pagination controls with refined editorial styling.
 */
export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const buildUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);
    if (page > 1) {
      params.set("page", String(page));
    } else {
      params.delete("page");
    }
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className="flex items-center justify-center gap-2 mt-14 pt-8 border-t border-ink-950/5"
      aria-label="Pagination"
    >
      <Link
        href={buildUrl(currentPage - 1)}
        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
          currentPage <= 1
            ? "text-ink-200 pointer-events-none"
            : "text-ink-600 hover:bg-white hover:shadow-soft border border-transparent hover:border-ink-950/5"
        }`}
        aria-disabled={currentPage <= 1}
      >
        &larr; Prev
      </Link>

      <div className="flex items-center gap-1.5 px-2">
        {pages.map((page) => (
          <Link
            key={page}
            href={buildUrl(page)}
            className={`min-w-[2.5rem] h-10 flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200 ${
              page === currentPage
                ? "bg-ink-950 text-cream shadow-lift"
                : "text-ink-500 hover:bg-white hover:text-ink-950 border border-transparent hover:border-ink-950/5"
            }`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </Link>
        ))}
      </div>

      <Link
        href={buildUrl(currentPage + 1)}
        className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
          currentPage >= totalPages
            ? "text-ink-200 pointer-events-none"
            : "text-ink-600 hover:bg-white hover:shadow-soft border border-transparent hover:border-ink-950/5"
        }`}
        aria-disabled={currentPage >= totalPages}
      >
        Next &rarr;
      </Link>
    </nav>
  );
}
