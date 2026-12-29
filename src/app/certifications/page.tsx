import Link from "next/link";
import type { Metadata } from "next";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";
import { CertificationsClient } from "@/components/CertificationsClient";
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
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-pretty">
            A1 Forensics operates under documented laboratory quality systems,
            chain-of-custody protocols, and statutory evidence standards so
            every technical report withstands judicial scrutiny across India.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16 px-xl">
        <CertificationsClient certifications={certifications} />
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
