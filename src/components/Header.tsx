"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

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
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md md:bg-surface md:backdrop-blur-none border-b border-border">
      <div className="max-w-6xl mx-auto px-xl h-16 md:h-24 flex items-center justify-between gap-lg">
        <Link href="/" className="flex items-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="A1-Forensics — In Aid of Law"
            className="h-12 md:h-20 w-auto object-contain mix-blend-multiply brightness-110 contrast-125"
          />
        </Link>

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

        <div className="flex items-center gap-md">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-hover text-on-primary px-lg py-2.5 font-label text-body-sm font-medium transition-opacity duration-fast hover:opacity-90"
          >
            <span>Submit a case</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface/70 text-text-primary"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-border bg-surface/95 backdrop-blur-md px-xl py-md flex flex-col gap-sm"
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
                onClick={() => setMobileOpen(false)}
                className={
                  isActive
                    ? "py-2 font-body text-body-sm font-medium text-text-primary"
                    : "py-2 font-body text-body-sm text-text-secondary hover:text-text-primary"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
