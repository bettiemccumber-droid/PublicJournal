interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
  variant?: "default" | "minimal" | "bold";
}

/**
 * Page header with multiple visual variants per route.
 */
export default function PageHeader({
  title,
  description,
  children,
  variant = "default",
}: PageHeaderProps) {
  if (variant === "minimal") {
    return (
      <div className="border-b border-ink-950/5 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink-950 tracking-tight animate-fade-in-up">
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-ink-500 max-w-2xl animate-fade-in-up stagger-1">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    );
  }

  if (variant === "bold") {
    return (
      <div className="relative overflow-hidden mesh-dark text-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-accent-300 mb-4 animate-fade-in-up">
            PublicJournal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl animate-fade-in-up stagger-1">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg text-white/60 max-w-2xl leading-relaxed animate-fade-in-up stagger-2">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden border-b border-ink-950/5">
      <div className="absolute inset-0 mesh-warm" />
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-accent-500/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="max-w-3xl animate-fade-in-up">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-600 mb-4">
            <span className="w-8 h-px bg-accent-500" />
            PublicJournal
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-ink-950 tracking-tight mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-lg text-ink-500 leading-relaxed">{description}</p>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
