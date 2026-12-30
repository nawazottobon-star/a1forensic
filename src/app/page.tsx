import Link from "next/link";
import type { Metadata } from "next";
import { getServices, getSiteSettings } from "@/lib/store";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";
import { BreakableText } from "@/components/BreakableText";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "A1-FORENSICS — Forensic Lab Anantapur | Handwriting & Digital Forensics India",
  description:
    "A1-FORENSICS (A1 Forensics Private Limited, Anantapur) provides handwriting expert services in Andhra Pradesh, fingerprint identification, digital forensics in India, and BSA 2023 court testimony.",
  keywords: [
    "forensic lab Anantapur",
    "handwriting expert Andhra Pradesh",
    "digital forensics India",
    "A1-FORENSICS",
  ],
};

export default async function HomePage() {
  const [services, settings] = await Promise.all([
    getServices(),
    getSiteSettings(),
  ]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-7 md:py-16 px-xl">
        <ForensicBackdrop variant="hero" />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-lg md:gap-xl items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-4 md:gap-lg">
            <h1 className="font-display text-[clamp(25px,6.8vw,32px)] leading-[1.18] md:text-display-lg text-text-primary text-balance">
              A1-FORENSICS: Independent forensic science for legal clarity.
            </h1>

            <p className="font-body text-[14px] leading-[1.5] md:text-body-md text-text-secondary max-w-prose text-pretty">
              A1 Forensics delivers scientific evidence examination and expert
              witness testimony for lawyers, insurance companies, law
              enforcement, and corporate legal teams.
            </p>

            <div className="w-full grid grid-cols-2 md:flex md:flex-wrap items-center gap-2 md:gap-md">
              <Link
                href="/contact"
                className="whitespace-nowrap inline-flex items-center justify-center gap-1.5 md:gap-sm rounded-full bg-primary text-on-primary px-3 md:px-lg py-2.5 md:py-3 font-label text-[13px] md:text-body-sm font-medium hover:opacity-90 transition-opacity duration-fast"
              >
                <span
                  className="material-symbols-outlined text-base md:text-title-lg"
                  aria-hidden="true"
                >
                  upload_file
                </span>
                <span>Submit a case</span>
              </Link>

              <a
                href="#services"
                className="whitespace-nowrap inline-flex items-center justify-center rounded-full bg-surface-container text-text-primary border border-border px-3 md:px-lg py-2.5 md:py-3 font-label text-[13px] md:text-body-sm font-medium hover:bg-surface-dim transition-colors duration-fast"
              >
                <span>Explore services</span>
              </a>
            </div>

            <div className="w-full pt-4 md:pt-lg border-t border-border grid grid-cols-3 gap-sm md:gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-[18px] md:text-headline-md text-text-primary tabular-nums">
                  {services.length}
                </span>
                <span className="font-label text-[11px] md:text-label-sm text-text-secondary">
                  Core disciplines
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-[18px] md:text-headline-md text-text-primary tabular-nums">
                  BSA 2023
                </span>
                <span className="font-label text-[11px] md:text-label-sm text-text-secondary">
                  Sec. 39 &amp; 63 compliant
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-[18px] md:text-headline-md text-text-primary tabular-nums">
                  48 hrs
                </span>
                <span className="font-label text-[11px] md:text-label-sm text-text-secondary">
                  Initial case review
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-surface border border-border rounded-xl p-sm shadow-sm">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/image_1-mobile.webp"
                  type="image/webp"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/image_1.png"
                  alt="A1 Forensics examination workspace with precision microscope and case documentation"
                  className="w-full h-56 md:h-[400px] object-cover rounded-lg"
                />
              </picture>
              <div className="px-sm sm:px-md py-sm flex items-center justify-end">
                <span className="inline-flex items-center gap-xs rounded-full bg-surface-container text-text-primary px-3 py-1 font-label text-label-sm shrink-0">
                  <span>ISO 17025 Aligned</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section
        id="services"
        className="py-16 px-xl bg-surface-dim border-y border-border"
      >
        <div className="max-w-6xl mx-auto flex flex-col gap-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg text-text-primary">
                Forensic disciplines
              </h2>
              <p className="font-body text-body-md text-text-secondary md:whitespace-nowrap">
                Five specialized examination practices supporting civil,
                commercial, criminal, and insurance proceedings.
              </p>
            </div>
            <Link
              href="/services"
              className="font-label text-body-sm font-medium text-text-primary hover:underline inline-flex items-center gap-xs shrink-0"
            >
              <span>View all forensic services</span>
              <span
                className="material-symbols-outlined text-body-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            {services.map((discipline, index) => {
              const isWide =
                index === 4 ||
                (services.length % 2 === 1 && index === services.length - 1);
              const previewItems = discipline.items
                .filter((item) => item.homeDescription || index < 5)
                .slice(0, 3);

              return (
                <div
                  key={discipline.id}
                  style={{ "--stack-index": index } as React.CSSProperties}
                  className={`mobile-stack-card ${
                    isWide ? "md:col-span-2 " : ""
                  }h-full bg-surface border border-border rounded-xl p-lg shadow-sm flex flex-col justify-between gap-lg`}
                >
                  <div className="flex flex-col gap-md">
                    <div className="flex items-center gap-md">
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-surface-container text-text-primary shrink-0">
                        <ServiceIcon
                          icon={discipline.icon}
                          className="w-6 h-6 text-text-primary"
                        />
                      </span>
                      <h3 className="font-title text-title-lg text-text-primary">
                        {discipline.homeTitle || discipline.title}
                      </h3>
                    </div>

                    <ul
                      className={
                        isWide
                          ? "grid grid-cols-1 md:grid-cols-3 gap-md pt-sm border-t border-border-subtle"
                          : "flex flex-col gap-sm pt-sm border-t border-border-subtle"
                      }
                    >
                      {previewItems.map((item) => (
                        <li key={item.id} className="flex flex-col gap-xs">
                          <span className="font-label text-body-sm font-medium text-text-primary text-balance">
                            <BreakableText
                              text={item.homeTitle || item.title}
                            />
                          </span>
                          <span className="font-body text-body-sm text-text-secondary prose-justify">
                            <BreakableText
                              text={item.homeDescription || item.description}
                            />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?discipline=${encodeURIComponent(
                      discipline.title
                    )}`}
                    className="font-label text-label-sm text-text-primary hover:underline inline-flex items-center gap-xs"
                  >
                    <span>{discipline.ctaLabel}</span>
                    <span
                      className="material-symbols-outlined text-body-sm"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Standards & Methodology Section */}
      <section id="standards" className="relative overflow-hidden py-16 px-xl">
        <ForensicBackdrop variant="nodes" />
        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-surface border border-border rounded-xl p-sm shadow-sm">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/image_2-mobile.webp"
                  type="image/webp"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/image_2.png"
                  alt="Forensic document examination workstation with stereo microscope, illuminated light table, and evidence scale ruler"
                  className="w-full h-56 md:h-[380px] object-cover rounded-lg"
                />
              </picture>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-lg">
            <div className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-lg text-text-primary">
                Built for judicial scrutiny
              </h2>
              <p className="font-body text-body-md text-text-secondary max-w-prose prose-justify">
                Every examination follows documented laboratory procedures so
                your evidence remains defensible from intake to testimony.
              </p>
            </div>

            <div className="flex flex-col gap-lg">
              <div className="flex items-start gap-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-text-primary shrink-0">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    fact_check
                  </span>
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-lg text-text-primary">
                    Strict Chain of Custody
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary prose-justify">
                    Tamper-evident sealing, timestamped intake logs, and
                    restricted laboratory access for every exhibit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-text-primary shrink-0">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    task_alt
                  </span>
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-lg text-text-primary">
                    Dual-Examiner Peer Review
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary prose-justify">
                    Findings are independently verified by a second senior
                    specialist prior to issuing any court report.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-md">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-text-primary shrink-0">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    description
                  </span>
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-title text-title-lg text-text-primary">
                    Clear, Objective Reporting
                  </h3>
                  <p className="font-body text-body-sm text-text-secondary prose-justify">
                    Structured visual exhibits and plain-language conclusions
                    formatted for courts and arbitration panels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Consultation CTA */}
      <section id="contact" className="pb-16 px-xl">
        <div className="relative overflow-hidden max-w-6xl mx-auto bg-primary text-on-primary rounded-xl p-lg md:p-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-lg">
          <ForensicBackdrop variant="nodes" dark />
          <div className="relative z-10 flex flex-col gap-sm max-w-xl">
            <h2 className="font-headline text-headline-md text-on-primary">
              Need an objective forensic opinion?
            </h2>
            <p className="font-body text-body-md text-border">
              Share your case summary confidentially with our Anantapur
              laboratory for a feasibility check and turnaround estimate.
            </p>
          </div>
          <div className="relative z-10 w-full md:w-auto flex flex-wrap items-center gap-md shrink-0">
            <Link
              href="/contact"
              className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-surface text-text-primary px-lg py-3 font-label text-body-sm font-medium hover:bg-surface-container transition-colors duration-fast"
            >
              <span>Submit a case</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
