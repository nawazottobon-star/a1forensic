import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { getServices, getSiteSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Case Submission — A1 Forensics",
  description:
    "Submit case details for an initial forensic feasibility review, or reach our Ananthapur laboratory directly to schedule physical exhibit intake.",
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
