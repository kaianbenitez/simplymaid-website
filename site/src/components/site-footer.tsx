import Image from "next/image";
import Link from "next/link";
import type { NavigationLink } from "@/components/mobile-nav";

const SERVICE_AREAS = [
  { name: "Tulsa, OK", slug: "tulsa-ok" },
  { name: "Bartlesville, OK", slug: "bartlesville-ok" },
  { name: "Bixby, OK" },
  { name: "Broken Arrow, OK" },
  { name: "Collinsville, OK", slug: "collinsville-ok" },
  { name: "Glenpool, OK" },
  { name: "Jenks, OK" },
  { name: "Owasso, OK", slug: "owasso-ok" },
  { name: "Skiatook, OK", slug: "skiatook-ok" },
  { name: "Sperry, OK" },
  { name: "Avant, OK" },
  { name: "Barnsdall, OK", slug: "barnsdall-ok" },
  { name: "Bowring, OK" },
  { name: "Copan, OK", slug: "copan-ok" },
  { name: "Delaware, OK" },
  { name: "Dewey, OK", slug: "dewey-ok" },
  { name: "Nowata, OK", slug: "nowata-ok" },
  { name: "Ochelata, OK", slug: "ochelata-ok" },
  { name: "Oologah, OK", slug: "oologah-ok" },
  { name: "Ramona, OK", slug: "ramona-ok" },
  { name: "Talala, OK" },
  { name: "Vera, OK" },
  { name: "Wann, OK" },
];

const COMPANY_LINKS: NavigationLink[] = [
  { href: "/about-us", label: "About Us" },
  { href: "/staff", label: "Cleaning Technicians" },
  { href: "/careers", label: "Careers" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
  {
    href: "https://squareup.com/gift/BYHMZK3P9568V/order",
    label: "Gift Cards",
    external: true,
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate/15 bg-deep text-cloud">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/brand/simply-maid-logo.png"
            alt="Simply Maid"
            width={160}
            height={56}
            className="mb-4 w-auto brightness-0 invert"
          />
          <p className="text-sm text-cloud/70">
            Trusted residential and commercial cleaning serving Tulsa,
            Bartlesville, and the surrounding communities.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-fresh">Company</h3>
          <ul className="space-y-2 text-sm text-cloud/80">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="hover:text-cloud"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-fresh">
            Service Areas
          </h3>
          <ul className="space-y-2 text-sm text-cloud/80">
            {SERVICE_AREAS.map(({ name, slug }) => (
              <li key={name}>
                {slug ? (
                  <Link href={`/cleaning-services/${slug}`} className="hover:text-cloud">
                    {name}
                  </Link>
                ) : (
                  name
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg text-fresh">Contact</h3>
          <p className="text-sm text-cloud/80">
            <a href="tel:+19187706346" className="hover:text-cloud">
              918-770-6346
            </a>
          </p>
          <p className="mt-1 text-sm text-cloud/80">
            <a href="mailto:Sparkle@simplymaid.co" className="hover:text-cloud">
              Sparkle@simplymaid.co
            </a>
          </p>
          <p className="mt-3 text-xs text-cloud/60">
            Cleaning Hours: Mon–Fri, 9am–5pm
          </p>
          <div className="mt-4 flex gap-4 text-xs text-cloud/60">
            <Link href="/privacy-policy" className="hover:text-cloud">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-cloud">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-cloud/10 px-6 py-4 text-center text-xs text-cloud/50">
        © {new Date().getFullYear()} Simply Maid. All rights reserved.
      </div>
    </footer>
  );
}
