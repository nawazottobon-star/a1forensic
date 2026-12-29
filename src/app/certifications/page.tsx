import Link from "next/link";
import type { Metadata } from "next";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";

export const metadata: Metadata = {
  title: "Company Certifications & Standards — A1 Forensics",
  description:
    "A1 Forensics operates under documented laboratory quality systems, chain-of-custody protocols, and statutory evidence standards so every technical report withstands judicial scrutiny across India.",
};

const CERTIFICATIONS = [
  {
    icon: "verified",
    badge: "Laboratory Competence",
    title: "ISO/IEC 17025:2017 — Testing & Calibration",
    description:
      "International standard governing forensic testing laboratory competence, instrument calibration traceability, and reproducible examination workflows across document, fingerprint, and digital exhibits.",
    metaLeftLabel: "Certificate No.",
    metaLeftValue: "ISO-17025-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "QDE, Prints & Digital",
  },
  {
    icon: "shield_lock",
    badge: "Digital Evidence",
    title: "ISO/IEC 27037:2012 — Digital Evidence Handling",
    description:
      "Standardized guidelines for identification, write-blocked acquisition, cryptographic SHA-256 hashing, and preservation of mobile, computer, and cloud-hosted digital evidence.",
    metaLeftLabel: "Reference Code",
    metaLeftValue: "ISO-27037-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "Imaging & Chain of Custody",
  },
  {
    icon: "gavel",
    badge: "Statutory Compliance",
    title: "BSA 2023 — Sec. 39 & Sec. 63(4) Compliance",
    description:
      "All expert opinions and electronic record certifications are structured for admissibility under Bharatiya Sakshya Adhiniyam, 2023, including Part A and Part B hash verification schedules.",
    metaLeftLabel: "Jurisdiction",
    metaLeftValue: "Pan-India Courts",
    metaRightLabel: "Scope",
    metaRightValue: "Expert Witness & Sec. 63(4)",
  },
  {
    icon: "fact_check",
    badge: "Quality Management",
    title: "ISO 9001:2015 — Quality Management System",
    description:
      "Documented intake logging, tamper-evident exhibit sealing, dual-examiner peer review, and controlled archival of case files from initial submission to courtroom deposition.",
    metaLeftLabel: "Certificate No.",
    metaLeftValue: "ISO-9001-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "Peer Review & Archival",
  },
];

export default function CertificationsPage() {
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
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-pretty">
            A1 Forensics operates under documented laboratory quality systems,
            chain-of-custody protocols, and statutory evidence standards so
            every technical report withstands judicial scrutiny across India.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 px-xl">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
          {CERTIFICATIONS.map((cert, idx) => (
            <article
              key={cert.title}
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
                  <p className="font-body text-body-sm text-text-secondary text-pretty">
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
            <p className="font-body text-body-md text-text-secondary text-pretty">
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
