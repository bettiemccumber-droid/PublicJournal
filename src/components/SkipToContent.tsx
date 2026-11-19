/**
 * Accessibility skip link for keyboard users to jump past navigation.
 */
export default function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-ink-950 focus:text-cream focus:text-sm focus:font-semibold focus:shadow-lift"
    >
      Skip to content
    </a>
  );
}
