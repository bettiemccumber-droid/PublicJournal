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

  useEffect(() => {
    fetch("/api/posts", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]));
  }, []);

  if (!posts.length) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <h2 className="font-display text-2xl font-bold mb-4">From the desk</h2>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="underline">
              {post.title}
            </Link>
            {post.excerpt ? <p className="text-sm text-ink-400">{post.excerpt}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
