import SocialLinks from "@/components/SocialLinks";

/**
 * Fixed vertical social sidebar for desktop viewports.
 */
export default function SocialWidget() {
  return (
    <aside
      className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden xl:block animate-fade-in"
      aria-label="Social media links"
    >
      <div className="flex flex-col items-center gap-3 py-4 px-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-ink-950/8 shadow-lift">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400">
          Follow
        </span>
        <div className="w-6 h-px bg-ink-950/10" aria-hidden="true" />
        <SocialLinks variant="widget" layout="column" />
      </div>
    </aside>
  );
}
