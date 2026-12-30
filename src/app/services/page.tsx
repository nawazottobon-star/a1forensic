import Link from "next/link";
import type { Metadata } from "next";
import { getServices } from "@/lib/store";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";
import { BreakableText } from "@/components/BreakableText";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Forensic Services — Handwriting Expert Andhra Pradesh & Digital Forensics India | A1 Forensics",
  description:
    "Questioned Document Examination, Fingerprint Analysis, Digital Forensics in India, Insurance Claim Evidence Collection, and BSA 2023 Expert Witness services from our forensic lab in Anantapur.",
  keywords: [
    "handwriting expert Andhra Pradesh",
    "digital forensics India",
    "forensic lab Anantapur",
    "questioned document examination",
    "fingerprint analysis",
  ],
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden py-16 px-xl bg-surface-dim border-b border-border">
        <ForensicBackdrop variant="grid" />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-lg">
          <div className="flex flex-col gap-sm max-w-2xl">
            <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
              A1 Forensics • Service Catalog
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
              Forensic Examination Services
            </h1>
            <p className="font-body text-body-md text-text-secondary prose-justify">
              Objective laboratory analysis, documented chain-of-custody, and
              court-ready expert opinions aligned with BSA 2023 and ISO/IEC
              27037.
            </p>
          </div>

          <div className="flex overflow-x-auto pb-1 md:pb-0 md:flex-wrap gap-sm">
            {services.map((discipline) => (
              <a
                key={discipline.id}
                href={`#${discipline.slug}`}
                className="shrink-0 rounded-full bg-surface border border-border px-md py-2 font-label text-label-sm text-text-primary hover:border-primary transition-colors duration-fast"
              >
                {discipline.pillLabel}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Discipline Sections */}
      {services.map((discipline, index) => {
        const isAltBg = index % 2 === 1;
        const isLast = index === services.length - 1;
        const isFiveItems = discipline.items.length === 5;

        return (
          <section
            key={discipline.id}
            id={discipline.slug}
            className={`py-16 px-xl ${isAltBg ? "bg-surface-dim " : ""}${
              !isLast ? "border-b border-border" : ""
            }`}
          >
            <div className="max-w-6xl mx-auto flex flex-col gap-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-md">
                <div className="flex items-center gap-md">
                  <span
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl text-text-primary shrink-0 ${
                      isAltBg
                        ? "bg-surface border border-border"
                        : "bg-surface-container"
                    }`}
                  >
                    <ServiceIcon
                      icon={discipline.icon}
                      className="w-6 h-6 text-text-primary"
                    />
                  </span>
                  <div className="flex flex-col gap-xs">
                    <h2 className="font-headline text-headline-md text-text-primary">
                      {discipline.title}
                    </h2>
                    <p className="font-body text-body-sm text-text-secondary">
                      {discipline.subtitle}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/contact?discipline=${encodeURIComponent(
                    discipline.title
                  )}`}
                  className="w-full md:w-auto whitespace-nowrap inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-lg py-2.5 font-label text-label-sm hover:opacity-90 transition-opacity duration-fast self-start md:self-auto"
                >
                  {discipline.ctaLabel}
                </Link>
              </div>

              <div
                className={
                  isFiveItems
                    ? "grid grid-cols-1 md:grid-cols-6 gap-lg items-stretch"
                    : "grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch"
                }
              >
                {discipline.items.map((item, itemIdx) => {
                  const colSpanClass = isFiveItems
                    ? itemIdx < 3
                      ? "md:col-span-2"
                      : "md:col-span-3"
                    : "";

                  return (
                    <div
                      key={item.id}
                      style={{ "--stack-index": itemIdx } as React.CSSProperties}
                      className={`mobile-stack-card ${colSpanClass} h-full bg-surface border border-border rounded-xl p-lg flex flex-col gap-sm`}
                    >
                      <h3 className="font-title text-title-lg text-text-primary text-balance">
                        <BreakableText text={item.title} />
                      </h3>
                      <p className="font-body text-body-sm text-text-secondary prose-justify">
                        <BreakableText text={item.description} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
