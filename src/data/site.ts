import type { SiteConfig } from "@/types";

/**
 * Global site configuration for PublicJournal.
 */
export const siteConfig: SiteConfig = {
  name: "PublicJournal",
  tagline: "Honest Reviews. Smart Recommendations.",
  description:
    "PublicJournal delivers in-depth product reviews, platform comparisons, and curated recommendations to help you make confident decisions.",
  email: "hello@publicjournal.com",
  heroImages: [
    {
      id: "workspace",
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
      alt: "Modern minimalist workspace with laptop and natural light",
      label: "Workspace",
    },
    {
      id: "tech",
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
      alt: "Circuit board and technology close-up",
      label: "Technology",
    },
    {
      id: "lifestyle",
      src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1920&q=80",
      alt: "Cozy reading nook with books and warm lighting",
      label: "Lifestyle",
    },
    {
      id: "creative",
      src: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80",
      alt: "Creative gradient workspace inspiration",
      label: "Creative",
    },
  ],
  socialLinks: [
    {
      name: "Twitter",
      href: "https://twitter.com/publicjournal",
      icon: "twitter",
    },
    {
      name: "GitHub",
      href: "https://github.com/publicjournal",
      icon: "github",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/company/publicjournal",
      icon: "linkedin",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@publicjournal",
      icon: "youtube",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/publicjournal",
      icon: "instagram",
    },
  ],
};

/**
 * Navigation links used in header and footer.
 */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/**
 * All available article categories for filtering.
 */
export const articleCategories = [
  "All",
  "Product Recommendations",
  "Platform Recommendations",
  "Tech Reviews",
  "Guides & Tips",
] as const;

/**
 * Articles displayed per page in blog listing.
 */
export const ARTICLES_PER_PAGE = 6;
