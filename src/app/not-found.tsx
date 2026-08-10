import Link from "next/link";

/**
 * Custom 404 page with editorial styling.
 */
export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 mesh-warm">
      <div className="text-center animate-fade-in-up max-w-md">
        <p className="font-display text-8xl font-extrabold text-gradient mb-2">
          404
        </p>
        <h1 className="text-2xl font-display font-bold text-ink-950 mb-2">
          Page Not Found
        </h1>
        <p className="text-ink-500 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-ink-950 text-cream font-semibold hover:bg-accent-500 transition-all duration-300 shadow-lift"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
