import Link from "next/link";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-surface-dim border-t border-border py-xl pb-24 md:pb-xl px-xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-xl">
        <div className="flex flex-col gap-sm max-w-sm">
          <span className="font-title text-title-lg text-text-primary">
            A1 Forensics
          </span>
          <p className="font-body text-body-sm text-text-secondary">
            Qualified. Objective. Court-Ready. Serving legal professionals,
            insurers, and institutions throughout India.
          </p>
          <span className="font-label text-label-sm text-text-secondary pt-sm">
            © 2026 A1 Forensics Private Limited. All rights reserved.
          </span>
          <div className="flex items-center gap-md">
            <Link
              href="/privacy-policy"
              className="font-label text-label-sm text-text-secondary hover:text-text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="font-label text-label-sm text-text-secondary hover:text-text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="w-full md:w-auto grid grid-cols-2 gap-lg md:gap-xl">
          <div className="flex flex-col gap-sm">
            <span className="font-label text-label-sm font-medium text-text-primary">
              Navigation
            </span>
            <Link
              href="/"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Home
            </Link>
            <Link
              href="/services"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Services
            </Link>
            <Link
              href="/experts"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Experts
            </Link>
            <Link
              href="/certifications"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Certifications
            </Link>
            <Link
              href="/blog"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="font-body text-body-sm text-text-secondary hover:text-text-primary"
            >
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-sm">
            <span className="font-label text-label-sm font-medium text-text-primary">
              Laboratory
            </span>
            <span className="font-body text-body-sm text-text-secondary">
              {settings.shortLocation}
            </span>
            <span className="font-body text-body-sm text-text-secondary">
              {settings.email}
            </span>
            <span className="font-body text-body-sm text-text-secondary">
              {settings.phone}
            </span>
            <span className="font-body text-body-sm text-text-secondary">
              {settings.shortHours}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
