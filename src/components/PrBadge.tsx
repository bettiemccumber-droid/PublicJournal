interface PrBadgeProps {
  /** Overlay style for dark photo backgrounds. */
  onDark?: boolean;
  size?: "sm" | "md";
}

/**
 * Visible PR / advertising disclosure badge required for sponsored posts.
 */
export default function PrBadge({ onDark = false, size = "sm" }: PrBadgeProps) {
  const sizeClass =
    size === "md" ? "px-3 py-1.5 text-xs" : "px-2.5 py-1 text-[11px]";

  return (
    <span
      className={`inline-flex items-center rounded-lg font-bold tracking-wide ${sizeClass} ${
        onDark
          ? "bg-accent-500 text-white border border-accent-400/40 shadow-md"
          : "bg-accent-500 text-white border border-accent-600/20"
      }`}
      title="This article contains advertising"
    >
      PR
    </span>
  );
}
