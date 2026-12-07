"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { sortArticlesByDate, articles } from "@/data/articles";
import CategoryBadge from "@/components/CategoryBadge";
import PrBadge from "@/components/PrBadge";
import { formatDate } from "@/lib/utils";

/**
 * Editorial hero with split layout, stats, and selectable backgrounds.
 */
export default function Hero() {
  const [activeHero, setActiveHero] = useState(siteConfig.heroImages[0]);
  const latestArticle = sortArticlesByDate(articles)[0];

  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden -mt-[4.25rem] pt-[4.25rem]">
      <div className="absolute inset-0">
        <Image
          key={activeHero.id}
          src={activeHero.src}
          alt={activeHero.alt}
          fill
          priority
          className="object-cover scale-105 animate-fade-in"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-950/95 via-ink-950/75 to-ink-950/40" />
        <div className="absolute inset-0 mesh-dark opacity-60 mix-blend-soft-light" />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full glass-dark text-[11px] font-semibold uppercase tracking-widest text-accent-300">
                Independent Editorial
              </span>
              <span className="hidden sm:inline text-sm text-white/50">
                50,000+ monthly readers
              </span>
            </div>

            <h1 className="font-display text-[2.75rem] sm:text-6xl lg:text-[4.25rem] font-extrabold text-white leading-[0.95] tracking-tight mb-6">
              Cut through
              <span className="block text-gradient mt-1">the noise.</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl mb-8">
              {siteConfig.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-accent-500 text-white font-semibold hover:bg-accent-400 transition-all duration-300 hover:scale-[1.02] shadow-glow"
              >
                Explore Articles
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-dark text-white font-semibold hover:bg-white/15 transition-all duration-300"
              >
                Product Reviews
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-6 border-t border-white/10">
              {[
                { value: "10+", label: "In-depth guides" },
                { value: "6", label: "Product tests" },
                { value: "4", label: "Categories" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/50 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5 animate-fade-in-up stagger-2">
            {latestArticle && (
              <Link
                href={`/blog/${latestArticle.slug}`}
                className="group block glass-dark rounded-3xl overflow-hidden hover:shadow-glow transition-all duration-500 hover:-translate-y-1"
              >
                <div className="relative h-44 sm:h-52">
                  <Image
                    src={latestArticle.image}
                    alt={latestArticle.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {latestArticle.isPr ? <PrBadge onDark /> : null}
                      <CategoryBadge category={latestArticle.category} variant="overlay" />
                    </div>
                    <h2 className="mt-3 font-display text-lg sm:text-xl font-bold text-white line-clamp-2 group-hover:text-accent-300 transition-colors">
                      {latestArticle.title}
                    </h2>
                    <p className="mt-1 text-xs text-white/50">
                      {formatDate(latestArticle.date)} · {latestArticle.readTime}
                    </p>
                  </div>
                </div>
              </Link>
            )}

            <div className="glass-dark rounded-2xl p-4">
              <p className="text-[11px] uppercase tracking-widest text-white/40 mb-3">
                Scene selector
              </p>
              <div className="flex gap-2">
                {siteConfig.heroImages.map((hero) => (
                  <button
                    key={hero.id}
                    type="button"
                    onClick={() => setActiveHero(hero)}
                    className={`relative flex-1 h-14 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      activeHero.id === hero.id
                        ? "border-accent-400 scale-[1.03] shadow-glow"
                        : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
                    }`}
                    aria-label={`Select ${hero.label} background`}
                    title={hero.label}
                  >
                    <Image
                      src={hero.src}
                      alt={hero.label}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                    <span className="absolute inset-x-0 bottom-0 py-0.5 text-[9px] font-semibold text-white bg-ink-950/60 text-center">
                      {hero.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
