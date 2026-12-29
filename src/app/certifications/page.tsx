import Link from "next/link";
import type { Metadata } from "next";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";
import { getCertifications } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Company Certifications & Standards — A1 Forensics",
  description:
    "A1 Forensics operates under documented laboratory quality systems, chain-of-custody protocols, and statutory evidence standards so every technical report withstands judicial scrutiny across India.",
};

export default async function CertificationsPage() {
  const certifications = await getCertifications();

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden py-16 px-xl bg-surface-dim border-b border-border">
        <ForensicBackdrop variant="grid" />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-md">
          <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            Accreditation • Compliance • Quality Assurance
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
            Company Certifications &amp; Standards
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-justify">
            A1 Forensics operates under documented laboratory quality systems,
            chain-of-custody protocols, and statutory evidence standards so
            every technical report withstands judicial scrutiny across India.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 px-xl">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
          {certifications.map((cert, idx) => (
            <article
              key={cert.id}
              style={{ "--stack-index": idx } as React.CSSProperties}
              className="mobile-stack-card h-full bg-surface border border-border rounded-xl p-lg md:p-xl shadow-sm flex flex-col justify-between gap-lg"
            >
              <div className="flex flex-col gap-md">
                <div className="flex items-center justify-between gap-md">
                  <div className="w-12 h-12 rounded-lg bg-surface-container border border-border flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-headline-sm text-text-primary"
                      aria-hidden="true"
                    >
                      {cert.icon}
                    </span>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-surface-container text-text-primary px-3 py-1 font-label text-label-sm">
                    {cert.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <h2 className="font-headline text-headline-sm text-text-primary">
                    {cert.title}
                  </h2>
                  <p className="font-body text-body-sm text-text-secondary text-justify">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-border-subtle pt-md grid grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    {cert.metaLeftLabel}
                  </span>
                  <span className="font-body text-body-sm font-medium text-text-primary tabular-nums">
                    {cert.metaLeftValue}
                  </span>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    {cert.metaRightLabel}
                  </span>
                  <span className="font-body text-body-sm font-medium text-text-primary">
                    {cert.metaRightValue}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Court & Counsel Verification Band */}
      <section className="py-16 px-xl bg-surface-dim border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-xl">
          <div className="flex flex-col gap-sm max-w-2xl">
            <h2 className="font-headline text-headline-md text-text-primary text-balance">
              Need certified credential records for court filing?
            </h2>
            <p className="font-body text-body-md text-text-secondary text-justify">
              Advocates, insurers, and institutional clients may request
              verified copies of laboratory accreditation records, examiner
              qualifications, and calibration logs alongside any case
              submission.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-primary hover:bg-primary-hover text-on-primary px-lg py-3 font-label text-body-sm font-medium transition-opacity duration-fast hover:opacity-90"
            >
              <span>Request verification dossier</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
