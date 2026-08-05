import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { siteUrl } from "@/lib/site-url";
import { getCities, getSiteSettings } from "@/sanity/queries";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Simply Maid | Tulsa & Bartlesville House Cleaning",
  description:
    "Trusted residential and commercial cleaning in Tulsa and Bartlesville, OK.",
  alternates: { canonical: siteUrl("/") },
  openGraph: { siteName: "Simply Maid", type: "website", images: ["/photos/team-hero.webp"] },
  twitter: { card: "summary_large_image", images: ["/photos/team-hero.webp"] },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [settings, cities] = await Promise.all([getSiteSettings(), getCities()]);
  const jsonLd = { "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: settings?.title || "Simply Maid", url: siteUrl("/"), telephone: settings?.phone || "918-770-6346", email: settings?.email || "Sparkle@simplymaid.co", areaServed: cities.map((city) => ({ "@type": "City", name: city.name })) };
  // AggregateRating is deferred until real review documents exist in Sanity.
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cloud text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}