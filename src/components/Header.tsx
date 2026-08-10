"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/site";

/**
 * Site header with adaptive styling for homepage hero overlap.
 */
export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const onHero = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        onHero
          ? "bg-transparent border-transparent"
          : "bg-cream/85 backdrop-blur-xl border-b border-ink-950/5 shadow-soft"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[4.25rem]">
          <Link href="/" className="flex items-center gap-3 group">
            <span
              className={`relative flex items-center justify-center w-10 h-10 rounded-2xl font-display font-extrabold text-sm tracking-tight transition-all duration-300 group-hover:scale-105 ${
                onHero
                  ? "bg-white text-ink-950 shadow-glow"
                  : "bg-ink-950 text-cream shadow-lift"
              }`}
            >
              PJ
            </span>
            <div className="leading-none">
              <span
                className={`block font-display text-lg font-bold tracking-tight transition-colors ${
                  onHero ? "text-white" : "text-ink-950"
                }`}
              >
                {siteConfig.name}
              </span>
              <span
                className={`hidden sm:block text-[10px] uppercase tracking-[0.18em] font-medium ${
                  onHero ? "text-white/60" : "text-ink-400"
                }`}
              >
                Reviews & Guides
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full border border-transparent">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? onHero
                        ? "bg-white/15 text-white backdrop-blur-sm"
                        : "bg-ink-950 text-cream shadow-soft"
                      : onHero
                        ? "text-white/75 hover:text-white hover:bg-white/10"
                        : "text-ink-600 hover:text-ink-950 hover:bg-ink-950/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/blog"
              className={`hidden md:inline-flex items-center px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                onHero
                  ? "bg-accent-500 text-white hover:bg-accent-400 shadow-glow"
                  : "bg-accent-500 text-white hover:bg-accent-600 shadow-soft hover:shadow-glow"
              }`}
            >
              Latest Posts
            </Link>
            <button
              type="button"
              className={`lg:hidden p-2.5 rounded-xl transition-colors ${
                onHero
                  ? "text-white hover:bg-white/10"
                  : "text-ink-700 hover:bg-ink-950/5"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ease-out ${
            mobileOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav
            className={`flex flex-col gap-1 pt-2 pb-1 rounded-2xl ${
              onHero ? "glass-dark p-2" : "bg-white/80 backdrop-blur p-2 border border-ink-950/5"
            }`}
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? onHero
                        ? "bg-white/15 text-white"
                        : "bg-ink-950 text-cream"
                      : onHero
                        ? "text-white/80 hover:bg-white/10"
                        : "text-ink-600 hover:bg-ink-950/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
