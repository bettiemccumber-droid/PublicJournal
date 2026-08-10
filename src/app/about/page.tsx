import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — our mission, team, and editorial standards.`,
};

const team = [
  {
    name: "Sarah Chen",
    role: "Editor-in-Chief",
    bio: "Former tech journalist with 10+ years covering consumer electronics and productivity tools.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    name: "Marcus Webb",
    role: "Senior Reviewer",
    bio: "Hardware enthusiast and software engineer who tests every product we recommend.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    name: "Elena Rodriguez",
    role: "Platform Analyst",
    bio: "SaaS consultant specializing in platform comparisons and workflow optimization.",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

const values = [
  {
    title: "Unbiased Reviews",
    description:
      "We purchase products ourselves and never let sponsorships influence our rankings.",
    icon: "🎯",
  },
  {
    title: "Hands-On Testing",
    description:
      "Every recommendation comes from real-world use — not spec sheets or press releases.",
    icon: "🔬",
  },
  {
    title: "Reader First",
    description:
      "Our content is written to help you decide, not to maximize affiliate commissions.",
    icon: "❤️",
  },
];

/**
 * About page with mission, team, and editorial values.
 */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        variant="bold"
        title="About PublicJournal"
        description="We're an independent editorial team dedicated to helping you navigate the overwhelming world of products and platforms."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20 animate-fade-in-up">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-950 mb-4">
              Our Mission
            </h2>
            <p className="text-ink-600 leading-relaxed mb-4">
              {siteConfig.name} was founded on a simple belief: everyone deserves
              access to honest, thorough product research before making a purchase
              decision. In a world flooded with sponsored content and affiliate-driven
              rankings, we stand apart.
            </p>
            <p className="text-ink-600 leading-relaxed mb-4">
              Our editorial team spends weeks — sometimes months — testing products
              and platforms in real-world conditions. We compare alternatives,
              identify deal-breakers, and only recommend what we&apos;d genuinely
              use ourselves.
            </p>
            <p className="text-ink-600 leading-relaxed">
              Whether you&apos;re choosing wireless earbuds, picking a CMS, or
              setting up a standing desk, we&apos;re here to cut through the noise
              and deliver clear, actionable guidance.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lift border border-ink-950/5">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
              alt="PublicJournal editorial team collaborating"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="mb-20">
          <h2 className="font-display text-2xl font-bold text-ink-950 mb-8 text-center">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="bento-cell bg-white p-8 text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="font-semibold text-ink-950 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="font-display text-2xl font-bold text-ink-950 mb-8 text-center">
            Meet the Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-2xl overflow-hidden shadow-lift ring-4 ring-cream">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <h3 className="font-semibold text-ink-950">{member.name}</h3>
                <p className="text-sm text-accent-600 mb-2">{member.role}</p>
                <p className="text-sm text-ink-500 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mesh-warm rounded-3xl p-8 sm:p-12 text-center animate-fade-in-up border border-ink-950/5">
          <h2 className="font-display text-2xl font-bold text-ink-950 mb-4">
            Join Our Community
          </h2>
          <p className="text-ink-500 mb-6 max-w-xl mx-auto">
            Follow us on social media for the latest reviews, deals, and
            behind-the-scenes testing updates.
          </p>
          <div className="flex justify-center mb-6">
            <SocialLinks />
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3.5 rounded-2xl bg-ink-950 text-cream font-semibold hover:bg-accent-500 transition-all duration-300 hover:scale-[1.02] shadow-lift"
          >
            Get in Touch
          </Link>
        </section>
      </div>
    </>
  );
}
