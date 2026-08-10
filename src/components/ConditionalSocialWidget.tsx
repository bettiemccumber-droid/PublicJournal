"use client";

import { usePathname } from "next/navigation";
import SocialWidget from "@/components/SocialWidget";

/**
 * Hides the fixed social widget on blog article pages where the sidebar provides links.
 */
export default function ConditionalSocialWidget() {
  const pathname = usePathname();
  const isArticleDetail =
    pathname.startsWith("/blog/") && pathname !== "/blog";

  if (isArticleDetail) return null;

  return <SocialWidget />;
}
