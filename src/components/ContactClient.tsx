"use client";

import { useState } from "react";
import type { SiteSettings } from "@/lib/types";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";

export function ContactClient({
  settings,
  disciplines,
  initialDiscipline,
}: {
  settings: SiteSettings;
  disciplines: string[];
  initialDiscipline?: string;
}) {
  const defaultDiscipline =
    initialDiscipline && disciplines.includes(initialDiscipline)
      ? initialDiscipline
      : disciplines[0] || "Questioned Document Examination (QDE)";

  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [discipline, setDiscipline] = useState(defaultDiscipline);
  const [summary, setSummary] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          organization: organization.trim(),
          email: email.trim(),
          phone: phone.trim(),
          discipline,
          summary: summary.trim(),
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(data.error || "Unable to submit case inquiry.");
      }

      setSubmitted(true);
      setFullName("");
      setOrganization("");
      setEmail("");
      setPhone("");
      setSummary("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Unable to submit case inquiry."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden py-16 px-xl bg-surface-dim border-b border-border">
        <ForensicBackdrop variant="grid" />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-md">
          {/* Desktop badge */}
          <span className="hidden lg:inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            Confidential Intake • 48-Hour Case Review
          </span>

          {/* Mobile-only top bar: Timings + Map Location (left) & WhatsApp (right) */}
          <div className="lg:hidden flex flex-wrap items-center justify-between gap-2 w-full">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 font-label text-[11px] font-medium text-text-primary bg-surface border border-border rounded-full px-2.5 py-1 whitespace-nowrap">
                <span
                  className="material-symbols-outlined text-body-sm text-text-primary"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span>{settings.shortHours}</span>
              </span>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  settings.location
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Laboratory Location in Google Maps"
                className="inline-flex items-center gap-1 rounded-full bg-surface border border-border text-text-primary px-2.5 py-1 font-label text-[11px] font-medium whitespace-nowrap"
              >
                <span
                  className="material-symbols-outlined text-body-sm"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>Location</span>
              </a>
            </div>

            <a
              href={`https://wa.me/916302334735?text=${encodeURIComponent(
                "Hello A1 Forensics, I am reaching out from your official website regarding a forensic examination and case inquiry."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex items-center gap-1 rounded-full bg-primary text-on-primary px-3 py-1 font-label text-[11px] font-medium whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-body-sm"
                aria-hidden="true"
              >
                chat
              </span>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
            Contact &amp; Case Submission
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl text-pretty">
            Submit case details for an initial forensic feasibility review, or
            reach our Anantapur laboratory directly to schedule physical exhibit
            intake.
          </p>
        </div>
      </section>

      {/* Contact & Intake Form */}
      <section className="py-16 px-xl">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* Left Column (Desktop) / Second on Mobile: Lab Info & Intake Steps */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-lg">
            <div className="bg-surface border border-border rounded-xl p-lg flex flex-col gap-md">
              <h2 className="font-title text-title-lg text-text-primary">
                Laboratory Details
              </h2>
              <div className="flex flex-col gap-md">
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-text-primary"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-text-primary">
                      Location
                    </span>
                    <span className="font-body text-body-sm text-text-secondary">
                      {settings.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-text-primary"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-text-primary">
                      Intake Email
                    </span>
                    <span className="font-body text-body-sm text-text-secondary">
                      {settings.email}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-text-primary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-text-primary">
                      Phone
                    </span>
                    <span className="font-body text-body-sm text-text-secondary">
                      {settings.phone}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-text-primary"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-text-primary">
                      Laboratory Hours
                    </span>
                    <span className="font-body text-body-sm text-text-secondary">
                      {settings.hours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-sm border-t border-border-subtle">
                <a
                  href={`https://wa.me/${(settings.whatsapp || settings.phone).replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    settings.whatsappMessage ||
                      "Hello A1 Forensics, I am reaching out from your official website regarding a forensic examination and case inquiry."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-sm rounded-full bg-primary text-on-primary px-lg py-2.5 font-label text-body-sm font-medium hover:opacity-90 transition-opacity duration-fast"
                >
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <span>Chat on WhatsApp Business</span>
                </a>
              </div>
            </div>

            <div className="bg-surface-dim border border-border rounded-xl p-lg flex flex-col gap-md">
              <h2 className="font-title text-title-lg text-text-primary">
                Intake Process
              </h2>
              <div className="flex flex-col gap-sm">
                <p className="font-body text-body-sm text-text-secondary">
                  1. Share your case discipline and exhibit count using the
                  form.
                </p>
                <p className="font-body text-body-sm text-text-secondary">
                  2. Our lead consultant confirms feasibility, fee schedule, and
                  turnaround within 48 hours.
                </p>
                <p className="font-body text-body-sm text-text-secondary">
                  3. Sealed physical exhibits or hash-verified digital images
                  are logged under chain of custody.
                </p>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl p-sm shadow-sm">
              <div className="relative w-full aspect-square md:aspect-auto md:h-56 rounded-lg overflow-hidden">
                <iframe
                  title="A1 Forensics Laboratory Location — New Revenue Colony, Anantapur, AP 515001"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    settings.location
                  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="absolute inset-0 w-full h-full border-0 grayscale pointer-events-none md:pointer-events-auto"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    settings.location
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open A1 Forensics location in Google Maps"
                  className="md:hidden absolute inset-0 z-10 flex items-end justify-end p-3"
                >
                  <span className="inline-flex items-center gap-xs rounded-full bg-primary text-on-primary px-md py-2 font-label text-label-sm shadow-sm">
                    <span
                      className="material-symbols-outlined text-body-sm"
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                    <span>Open in Maps</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop) / First on Mobile: Case Submission Form */}
          <div className="lg:col-span-7 order-1 lg:order-2 bg-surface border border-border rounded-xl p-5 sm:p-xl shadow-sm">
            <h2 className="font-headline text-headline-sm text-text-primary mb-md">
              Submit a Case for Evaluation
            </h2>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-md"
            >
              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="client-name"
                  className="font-label text-label-sm text-text-primary"
                >
                  Full name
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Adv. Srinivas Rao"
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="client-org"
                  className="font-label text-label-sm text-text-primary"
                >
                  Law firm / Organization
                </label>
                <input
                  id="client-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Chambers / Insurance Claims Unit"
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="client-email"
                  className="font-label text-label-sm text-text-primary"
                >
                  Email address
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="counsel@firm.in"
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label
                  htmlFor="client-phone"
                  className="font-label text-label-sm text-text-primary"
                >
                  Phone number
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98480 00000"
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-xs">
                <label
                  htmlFor="case-discipline"
                  className="font-label text-label-sm text-text-primary"
                >
                  Forensic discipline
                </label>
                <select
                  id="case-discipline"
                  value={discipline}
                  onChange={(e) => setDiscipline(e.target.value)}
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                >
                  {disciplines.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-xs">
                <label
                  htmlFor="case-summary"
                  className="font-label text-label-sm text-text-primary"
                >
                  Case summary &amp; exhibits
                </label>
                <textarea
                  id="case-summary"
                  rows={4}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Briefly describe the exhibits, court/claim context, and required timeline..."
                  className="rounded border border-border bg-surface px-md py-2.5 font-body text-body-sm text-text-primary"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-sm sm:gap-md pt-sm">
                <span className="font-label text-label-sm text-text-secondary text-center sm:text-left">
                  All submissions are handled confidentially.
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-lg py-3 font-label text-body-sm font-medium hover:opacity-90 transition-opacity duration-fast disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit case for evaluation"}
                </button>
              </div>
            </form>

            {errorMsg && (
              <div className="mt-lg p-md rounded-lg bg-surface-container border border-error/40 flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-error text-title-lg"
                  aria-hidden="true"
                >
                  error
                </span>
                <span className="font-body text-body-sm text-text-primary">
                  {errorMsg}
                </span>
              </div>
            )}

            {submitted && (
              <div className="mt-lg p-md rounded-lg bg-surface-container border border-border flex items-start gap-sm">
                <span
                  className="material-symbols-outlined text-success text-title-lg"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-body-sm font-semibold text-text-primary">
                    Case inquiry logged
                  </span>
                  <span className="font-body text-body-sm text-text-secondary">
                    Our Anantapur intake team will respond with feasibility and
                    fee details within 48 hours.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
