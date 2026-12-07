/**
 * Blog article category types for PublicJournal.
 */
export type ArticleCategory =
  | "Product Recommendations"
  | "Platform Recommendations"
  | "Tech Reviews"
  | "Guides & Tips";

/**
 * Blog article metadata and content structure.
 */
export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  author: string;
  image: string;
  imageAlt: string;
  tags: string[];
  featured?: boolean;
  /** When true, show a visible PR / sponsored disclosure badge. */
  isPr?: boolean;
}

/**
 * Product listing and review structure.
 */
export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: string;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  category: string;
  pros: string[];
  cons: string[];
  verdict: string;
  affiliateNote?: string;
}

/**
 * Site-wide configuration constants.
 */
export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  heroImages: HeroImage[];
  socialLinks: SocialLink[];
}

/**
 * Hero background image option for the landing page.
 */
export interface HeroImage {
  id: string;
  src: string;
  alt: string;
  label: string;
}

/**
 * Social media link for footer widget.
 */
export interface SocialLink {
  name: string;
  href: string;
  icon: "twitter" | "github" | "linkedin" | "youtube" | "instagram";
}

/**
 * Pagination result wrapper for article listings.
 */
export interface PaginatedResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}
