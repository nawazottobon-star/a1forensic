import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — A1 Forensics",
  description:
    "Privacy Policy and confidentiality standards for A1 Forensics Private Limited case inquiries and laboratory communications.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="py-16 px-xl bg-surface-dim border-b border-border">
        <div className="max-w-6xl mx-auto flex flex-col gap-md">
          <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            Legal &amp; Confidentiality
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary">
            Privacy Policy
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-justify">
            A1 Forensics Private Limited is committed to strict confidentiality,
            evidentiary integrity, and responsible handling of personal and
            case-related information.
          </p>
        </div>
      </section>

      <section className="py-16 px-xl">
        <div className="max-w-4xl mx-auto flex flex-col gap-lg">
          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              1. Information We Collect
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              When you submit a case inquiry through our website, we collect your
              name, organization or law firm name, email address, phone number,
              selected forensic discipline, and the case summary you provide.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              2. Purpose &amp; Confidentiality
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              Submitted information is used solely to evaluate forensic
              feasibility, provide turnaround and fee estimates, and maintain
              confidential communication with legal counsel, insurers, and
              authorized institutional clients. We do not sell, rent, or
              disclose inquiry data to third parties except as required by law
              or court order.
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              3. Evidence &amp; Data Security
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              Case inquiries and digital exhibits are handled under documented
              chain-of-custody protocols aligned with ISO/IEC 27037:2012 and the
              Bharatiya Sakshya Adhiniyam, 2023 (BSA 2023).
            </p>
          </div>

          <div className="bg-surface border border-border rounded-xl p-xl flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-text-primary">
              4. Contact for Privacy Inquiries
            </h2>
            <p className="font-body text-body-sm text-text-secondary">
              For questions regarding data retention or deletion requests,
              contact A1 Forensics Private Limited at info@a1-forensics.in or
              New Revenue Colony, Anantapur, AP 515001.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
