import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ConditionalSocialWidget from "@/components/ConditionalSocialWidget";
import { siteConfig } from "@/data/site";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

/**
 * Root layout wrapping all pages with header, footer, and global widgets.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${dmSans.variable} ${syne.variable} font-sans antialiased grain`}
      >
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ConditionalSocialWidget />
        <BackToTop />
      </body>
    </html>
  );
}
