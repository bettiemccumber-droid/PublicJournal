import {
  getCategoryShortLabel,
  getCategoryStyle,
} from "@/lib/design";

interface CategoryBadgeProps {
  category: string;
  size?: "sm" | "md";
  /** Glass badge for text/content areas on light backgrounds. */
  variant?: "default" | "overlay" | "onDark";
}

/**
 * Styled category label badge shared across cards and detail pages.
 */
export default function CategoryBadge({
  category,
  size = "sm",
  variant = "default",
}: CategoryBadgeProps) {
  const style = getCategoryStyle(category);
  const label =
    variant === "overlay" ? getCategoryShortLabel(category) : category;

  const sizeClass =
    size === "md"
      ? "px-3 py-1.5 text-xs gap-2"
      : "px-2.5 py-1 text-[11px] gap-1.5";

  if (variant === "overlay") {
    return (
      <span
        className={`inline-flex items-center max-w-full rounded-lg font-semibold shadow-md backdrop-blur-md bg-ink-950/80 text-white border border-white/15 ${sizeClass}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.overlayDot}`}
          aria-hidden="true"
        />
        <span className="truncate">{label}</span>
      </span>
    );
  }

  if (variant === "onDark") {
    return (
      <span
        className={`inline-flex items-center max-w-full rounded-lg font-semibold backdrop-blur-md bg-white/20 text-white border border-white/30 ${sizeClass}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.overlayDot}`}
          aria-hidden="true"
        />
        <span className="truncate">{label}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center max-w-full rounded-lg font-semibold border ${sizeClass} ${style.badge}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}
        aria-hidden="true"
      />
      <span className="truncate">{label}</span>
    </span>
  );
}
