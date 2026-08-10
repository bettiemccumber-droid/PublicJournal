import Link from "next/link";
import { navLinks, siteConfig, articleCategories } from "@/data/site";
import SocialLinks from "@/components/SocialLinks";

/**
 * Site footer with newsletter strip and multi-column layout.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const categories = articleCategories.filter((c) => c !== "All");

  return (
    <footer className="relative mt-8">
      <div className="mesh-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            <div className="lg:col-span-5">
              <Link href="/" className="inline-flex items-center gap-3 mb-5">
                <span className="flex items-center justify-center w-11 h-11 rounded-2xl bg-white text-ink-950 font-display font-extrabold text-sm">
                  PJ
                </span>
                <span className="font-display text-2xl font-bold">
                  {siteConfig.name}
                </span>
              </Link>
              <p className="text-white/60 leading-relaxed max-w-md mb-6">
                {siteConfig.description}
              </p>
              <SocialLinks variant="footer" />
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
                Navigate
              </h3>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-accent-300 transition-colors link-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40 mb-5">
                Categories
              </h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/blog?category=${encodeURIComponent(cat)}`}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/8 text-white/70 hover:bg-accent-500/20 hover:text-accent-200 border border-white/10 transition-all"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
              <p className="text-sm text-white/50">{siteConfig.email}</p>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <p className="text-xs text-white/30 italic">
              Honest reviews. Transparent affiliate disclosures.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
