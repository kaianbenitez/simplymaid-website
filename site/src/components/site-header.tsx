import Image from "next/image";
import Link from "next/link";
import { QuoteButton } from "@/components/quote-button";
import { MobileNav, type NavigationLink } from "@/components/mobile-nav";

const NAV_LINKS: NavigationLink[] = [
  { href: "/cleaning-services", label: "Cleaning Services" },
  { href: "/about-us", label: "About Us" },
  { href: "/staff", label: "Our Team" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  {
    href: "https://squareup.com/gift/BYHMZK3P9568V/order",
    label: "Gift Cards",
    external: true,
  },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate/15 bg-cloud/90 backdrop-blur">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/simply-maid-logo.png"
            alt="Simply Maid"
            width={168}
            height={59}
            className="w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="whitespace-nowrap text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="tel:+19187706346"
            className="hidden text-sm font-semibold text-ink sm:block"
          >
            918-770-6346
          </a>
          <QuoteButton size="sm">
            <span className="hidden sm:inline">Get a Free Quote</span>
            <span className="sm:hidden">Quote</span>
          </QuoteButton>
          <div className="shrink-0">
            <MobileNav links={NAV_LINKS} />
          </div>
        </div>
      </div>
    </header>
  );
}