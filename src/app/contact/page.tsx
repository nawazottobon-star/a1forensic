import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { getServices, getSiteSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Contact & Case Submission — Forensic Lab Anantapur | A1 Forensics",
  description:
    "Submit case details for a 48-hour forensic feasibility review, or reach A1 Forensics Private Limited at New Revenue Colony, Anantapur, AP 515001.",
  keywords: [
    "forensic lab Anantapur",
    "handwriting expert Andhra Pradesh",
    "digital forensics India",
    "A1 Forensics contact",
  ],
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ discipline?: string }>;
}) {
  const [settings, services, params] = await Promise.all([
    getSiteSettings(),
    getServices(),
    searchParams,
  ]);

  const disciplineOptions = services.map((s) =>
    s.id === "legal" ? "Legal Consultation & Expert Witness" : s.title
  );

  return (
    <ContactClient
      settings={settings}
      disciplines={disciplineOptions}
      initialDiscipline={params.discipline}
    />
  );
}
