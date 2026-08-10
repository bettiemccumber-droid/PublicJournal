import Link from "next/link";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
  dark?: boolean;
}

/**
 * Editorial section heading with optional eyebrow and CTA link.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12 ${alignClass}`}
    >
      <div className={align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"}>
        {eyebrow && (
          <span
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
              dark ? "text-accent-300" : "text-accent-600"
            }`}
          >
            <span
              className={`w-8 h-px ${dark ? "bg-accent-400" : "bg-accent-500"}`}
            />
            {eyebrow}
          </span>
        )}
        <h2
          className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
            dark ? "text-white" : "text-ink-950"
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-base leading-relaxed ${
              dark ? "text-ink-300" : "text-ink-500"
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className={`hidden sm:inline-flex items-center gap-2 text-sm font-semibold link-underline shrink-0 ${
            dark
              ? "text-white hover:text-accent-300"
              : "text-ink-700 hover:text-accent-600"
          }`}
        >
          {linkLabel}
          <span aria-hidden="true">&rarr;</span>
        </Link>
      )}
    </div>
  );
}
