"use client";

import { useState, FormEvent } from "react";
import PageHeader from "@/components/PageHeader";
import SocialLinks from "@/components/SocialLinks";
import { siteConfig } from "@/data/site";

const inputClass =
  "w-full px-4 py-3.5 rounded-2xl border border-ink-950/8 bg-cream-50 text-ink-950 placeholder-ink-300 focus:outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500/30 transition-all duration-200";

/**
 * Contact page with form and social links.
 */
export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <>
      <PageHeader
        variant="minimal"
        title="Contact Us"
        description="Have a question, suggestion, or partnership inquiry? We'd love to hear from you."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          <div className="lg:col-span-3 animate-fade-in-up">
            {submitted ? (
              <div className="rounded-3xl bg-sage-50 border border-sage-100 p-10 text-center shadow-soft">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-sage-500 text-white flex items-center justify-center">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-display text-xl font-bold text-ink-950 mb-2">
                  Message Sent!
                </h2>
                <p className="text-ink-500">
                  Thank you for reaching out. We&apos;ll get back to you within
                  2 business days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white border border-ink-950/5 p-8 sm:p-10 space-y-6 shadow-soft"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-ink-700 mb-2">
                      Name
                    </label>
                    <input type="text" id="name" name="name" required className={inputClass} placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-ink-700 mb-2">
                      Email
                    </label>
                    <input type="email" id="email" name="email" required className={inputClass} placeholder="you@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-ink-700 mb-2">
                    Subject
                  </label>
                  <select id="subject" name="subject" className={`${inputClass} bg-white`}>
                    <option>General Inquiry</option>
                    <option>Product Review Request</option>
                    <option>Partnership</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-ink-700 mb-2">
                    Message
                  </label>
                  <textarea id="message" name="message" required rows={5} className={`${inputClass} resize-none`} placeholder="How can we help?" />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3.5 rounded-2xl bg-ink-950 text-cream font-semibold hover:bg-accent-500 transition-all duration-300 disabled:opacity-60 hover:shadow-lift"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-5 animate-fade-in-up stagger-2">
            <div className="rounded-3xl mesh-dark text-white p-8">
              <h2 className="font-display text-xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white/90">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-accent-300 hover:text-accent-200 transition-colors text-sm">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-white/90">Response Time</p>
                    <p className="text-sm text-white/50">Within 2 business days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-ink-950/5 p-8 shadow-soft">
              <h3 className="font-display font-bold text-ink-950 mb-2">Follow Us</h3>
              <p className="text-sm text-ink-500 mb-5">Latest reviews and recommendations.</p>
              <SocialLinks />
            </div>

            <div className="rounded-3xl mesh-warm border border-ink-950/5 p-8">
              <h3 className="font-display font-bold text-ink-950 mb-2">Press & Partnerships</h3>
              <p className="text-sm text-ink-500 leading-relaxed">
                For media inquiries or brand partnerships, email us with
                &ldquo;Partnership&rdquo; in the subject line.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
