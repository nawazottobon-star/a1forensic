import Link from "next/link";
import type { Metadata } from "next";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";

export const metadata: Metadata = {
  title:
    "About A1 Forensics Private Limited — Forensic Lab Anantapur | BSA 2023",
  description:
    "A1 Forensics Private Limited (Anantapur HQ, AP 515001), founded by Abhishek Reddy Gollapalli (B.Sc. & M.Sc. Cybersecurity & Forensics), delivering court-admissible forensic examinations under BSA 2023.",
  keywords: [
    "A1 Forensics Private Limited",
    "forensic lab Anantapur",
    "Abhishek Reddy Gollapalli",
    "handwriting expert Andhra Pradesh",
    "digital forensics India",
    "BSA 2023 Section 39",
  ],
};

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden py-16 px-xl bg-surface-dim border-b border-border">
        <ForensicBackdrop variant="grid" />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-md">
          <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            A1 Forensics Private Limited • Anantapur HQ
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
            About A1 Forensics
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl prose-justify">
            Headquartered in New Revenue Colony, Anantapur, AP 515001, A1
            Forensics Private Limited is an independent forensic laboratory
            led by specialists trained in digital forensics, questioned document
            examination, fingerprint science, and courtroom testimony.
          </p>
        </div>
      </section>

      {/* Institutional Credentials & BSA 2023 */}
      <section className="pt-16 px-xl">
        <div className="max-w-6xl mx-auto bg-surface border border-border rounded-xl p-lg md:p-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs max-w-2xl">
            <span className="font-label text-label-sm text-text-secondary">
              Statutory &amp; Evidentiary Standards
            </span>
            <h2 className="font-title text-title-lg text-text-primary">
              Adherence to the Bharatiya Sakshya Adhiniyam, 2023 (BSA 2023)
            </h2>
            <p className="font-body text-body-sm text-text-secondary prose-justify">
              Every examination, chain-of-custody log, cryptographic hash
              schedule, and expert witness opinion issued by A1 Forensics
              Private Limited is structured for judicial admissibility under
              Section 39 and Section 63(4) of BSA 2023 across Indian courts.
            </p>
          </div>
          <Link
            href="/certifications"
            className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-surface-container text-text-primary border border-border px-lg py-2.5 font-label text-label-sm hover:border-primary transition-colors duration-fast shrink-0 self-start md:self-auto"
          >
            View certifications
          </Link>
        </div>
      </section>

      {/* Specialists Grid */}
      <section className="py-16 px-xl">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
          {/* Founder: Abhishek Reddy Gollapalli */}
          <article className="h-full bg-surface border border-border rounded-xl p-lg md:p-xl shadow-sm flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-lg">
              <div className="flex items-center gap-lg">
                <div className="flex flex-col gap-xs">
                  <span className="inline-flex items-center self-start rounded-full bg-surface-container text-text-primary px-3 py-0.5 font-label text-label-sm">
                    Founder &amp; Court Testimony Role
                  </span>
                  <h2 className="font-headline text-headline-sm text-text-primary">
                    Abhishek Reddy Gollapalli
                  </h2>
                  <p className="font-body text-body-sm text-text-secondary">
                    Founder &amp; Lead Forensic Consultant
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-md border-t border-border">
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    Qualifications
                  </span>
                  <p className="font-body text-body-sm text-text-primary">
                    B.Sc. &amp; M.Sc. Cybersecurity &amp; Forensics
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Trained at SIFS Delhi
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    Primary Specializations
                  </span>
                  <p className="font-body text-body-sm text-text-primary">
                    Digital Forensics &amp; Sec. 63 BSA
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Insurance &amp; Litigation Support
                  </p>
                </div>
              </div>

              <p className="font-body text-body-sm text-text-secondary prose-justify">
                Leads write-blocked digital media acquisition, mobile/endpoint
                extraction, electronic evidence certification, and advocate
                cross-examination preparation.
              </p>
            </div>

            <Link
              href="/contact?discipline=Digital%20Forensics"
              className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-surface-container text-text-primary border border-border px-lg py-2.5 font-label text-label-sm hover:border-primary transition-colors duration-fast self-start"
            >
              Consult with Abhishek Reddy
            </Link>
          </article>

          {/* Senior Forensic Scientist: Rahul */}
          <article className="h-full bg-surface border border-border rounded-xl p-lg md:p-xl shadow-sm flex flex-col justify-between gap-lg">
            <div className="flex flex-col gap-lg">
              <div className="flex items-center gap-lg">
                <div className="flex flex-col gap-xs">
                  <span className="inline-flex items-center self-start rounded-full bg-surface-container text-text-primary px-3 py-0.5 font-label text-label-sm">
                    Lab Analysis Role
                  </span>
                  <h2 className="font-headline text-headline-sm text-text-primary">
                    Rahul
                  </h2>
                  <p className="font-body text-body-sm text-text-secondary">
                    Senior Forensic Scientist
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-md border-t border-border">
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    Qualifications
                  </span>
                  <p className="font-body text-body-sm text-text-primary">
                    M.Sc. Forensic Science
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Gujarat FSL Alumnus
                  </p>
                </div>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-text-secondary">
                    Primary Specializations
                  </span>
                  <p className="font-body text-body-sm text-text-primary">
                    Questioned Documents (QDE)
                  </p>
                  <p className="font-body text-body-sm text-text-secondary">
                    Fingerprint Identification
                  </p>
                </div>
              </div>

              <p className="font-body text-body-sm text-text-secondary prose-justify">
                Directs signature and handwriting comparisons across Roman and
                Devanagari scripts, non-destructive ink/document inspection, and
                friction ridge minutiae analysis.
              </p>
            </div>

            <Link
              href="/contact?discipline=Questioned%20Document%20Examination%20(QDE)"
              className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-surface-container text-text-primary border border-border px-lg py-2.5 font-label text-label-sm hover:border-primary transition-colors duration-fast self-start"
            >
              Consult with Rahul
            </Link>
          </article>
        </div>
      </section>

      {/* Practice Standards Strip */}
      <section className="pb-16 px-xl">
        <div className="max-w-6xl mx-auto bg-surface-dim border border-border rounded-xl p-xl grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="flex flex-col gap-xs">
            <span className="font-headline text-headline-md text-text-primary tabular-nums">
              48 hrs
            </span>
            <span className="font-label text-label-sm text-text-secondary">
              Mean initial case review
            </span>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-headline text-headline-md text-text-primary tabular-nums">
              100%
            </span>
            <span className="font-label text-label-sm text-text-secondary">
              Dual-examiner peer review
            </span>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-headline text-headline-md text-text-primary tabular-nums">
              BSA 2023
            </span>
            <span className="font-label text-label-sm text-text-secondary">
              Sec. 39 &amp; Sec. 63(4) compliant
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
