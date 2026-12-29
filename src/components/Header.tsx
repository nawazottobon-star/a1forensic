"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/experts", label: "Experts" },
  { href: "/certifications", label: "Certifications" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-surface/85 backdrop-blur-md md:bg-surface md:backdrop-blur-none border-b border-border">
      <div className="max-w-6xl mx-auto px-2 md:px-xl h-16 md:h-24 flex items-center justify-between gap-1 md:gap-lg">
        <Link href="/" className="flex items-center shrink-0 -ml-1 md:ml-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="A1-Forensics — In Aid of Law"
            className="h-[clamp(26px,7.5vw,36px)] md:h-20 w-auto object-contain mix-blend-multiply brightness-110 contrast-125"
          />
        </Link>

        {/* Mobile: Always-visible single-row nav links (fits 320px+ identically) */}
        <nav
          aria-label="Mobile Navigation"
          className="flex md:hidden flex-1 min-w-0 items-center justify-between gap-0.5 overflow-x-auto no-scrollbar font-body text-[clamp(9.2px,2.7vw,12px)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "shrink-0 whitespace-nowrap text-text-primary font-medium border-b-2 border-primary pb-0.5"
                    : "shrink-0 whitespace-nowrap text-text-secondary hover:text-text-primary transition-colors duration-fast pb-0.5"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop: Standard wireframe navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-lg font-body text-body-sm"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-text-primary font-medium border-b-2 border-primary pb-1"
                    : "text-text-secondary hover:text-text-primary transition-colors duration-fast"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-md">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-hover text-on-primary px-lg py-2.5 font-label text-body-sm font-medium transition-opacity duration-fast hover:opacity-90"
          >
            <span>Submit a case</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
