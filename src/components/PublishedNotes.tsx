"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface PublishedNote {
  slug: string;
  title: string;
  excerpt?: string;
}

/**
 * Articles published from the ads platform. Static stories stay in the list below.
 */
export default function PublishedNotes() {
  const [posts, setPosts] = useState<PublishedNote[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/posts", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => {
        if (!cancelled) setPosts(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loaded || !posts.length) return null;

  return (
    <section className="border-b border-ink-950/5 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-600 mb-2">
              Fresh from the desk
            </p>
            <h2 className="font-display text-2xl font-bold text-ink-950">
              Newly Published
            </h2>
          </div>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full rounded-2xl border border-ink-950/5 bg-white p-5 shadow-soft hover:shadow-lift hover:-translate-y-0.5 transition-all duration-300"
              >
                <h3 className="font-display font-bold text-ink-950 group-hover:text-accent-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                {post.excerpt ? (
                  <p className="mt-2 text-sm text-ink-500 line-clamp-2">
                    {post.excerpt}
                  </p>
                ) : null}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-600">
                  Read <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
