import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — A1 Forensics",
  description:
    "Terms of Service governing website usage, case intake submissions, and forensic examination engagements with A1 Forensics Private Limited.",
};

export default function TermsOfServicePage() {
  return (
    <>
      <section className="py-16 px-xl bg-surface-dim border-b border-border">
        <div className="max-w-6xl mx-auto flex flex-col gap-md">
          <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            Legal &amp; Engagement Terms
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary">
            Terms of Service
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-justify">
            These Terms of Service govern your use of the A1 Forensics Private
            Limited website and preliminary case triage submissions.
          </p>
        </div>
      </section>

      <section className="py-16 px-xl">
        <div className="max-w-4xl mx-auto flex flex-col gap-lg">
          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              1. Informational Purpose &amp; Intake
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              Content published on this website—including Research &amp; Legal
              Briefings—is provided for informational purposes only and does not
              constitute formal legal advice. Submitting an online case inquiry
              initiates a feasibility review and does not by itself establish a
              formal forensic engagement until confirmed in writing.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              2. Objectivity &amp; Statutory Compliance
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              All laboratory examinations and expert witness opinions issued by
              A1 Forensics Private Limited are strictly objective, science-based,
              and independent of case outcomes, structured in accordance with
              Section 39 and Section 63(4) of the Bharatiya Sakshya Adhiniyam,
              2023.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              3. Intellectual Property
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              All branding, laboratory documentation, and read-only PDF
              briefings are the property of A1 Forensics Private Limited and may
              not be redistributed commercially without prior written consent.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              4. Governing Law
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              These terms are governed by the laws of India, with jurisdiction
              in Anantapur, Andhra Pradesh.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
