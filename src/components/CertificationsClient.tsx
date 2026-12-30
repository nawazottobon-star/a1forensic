"use client";

import { useEffect, useState } from "react";
import type { Certification } from "@/lib/types";
import { BreakableText } from "@/components/BreakableText";

function getDriveUrls(urlOrId: string): { viewUrl: string; previewUrl: string } {
  const trimmed = urlOrId.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
    const previewUrl = match
      ? `https://drive.google.com/file/d/${encodeURIComponent(match[1])}/preview`
      : trimmed;
    return { viewUrl: trimmed, previewUrl };
  }
  const encoded = encodeURIComponent(trimmed);
  return {
    viewUrl: `https://drive.google.com/file/d/${encoded}/view?usp=sharing`,
    previewUrl: `https://drive.google.com/file/d/${encoded}/preview`,
  };
}

export function CertificationsClient({
  certifications,
}: {
  certifications: Certification[];
}) {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeCert) {
        setActiveCert(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  useEffect(() => {
    document.body.style.overflow = activeCert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeCert]);

  const driveUrls = activeCert?.documentUrl
    ? getDriveUrls(activeCert.documentUrl)
    : null;

  return (
    <>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
        {certifications.map((cert, idx) => (
          <article
            key={cert.id}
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

              <h2 className="font-title text-title-lg text-text-primary">
                {cert.title}
              </h2>

              <p className="font-body text-body-sm text-text-secondary prose-justify">
                <BreakableText text={cert.description} />
              </p>
            </div>

            <div className="pt-md border-t border-border-subtle flex items-end justify-between gap-md">
              <div className="grid grid-cols-2 gap-md flex-1">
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

              <button
                type="button"
                onClick={() => setActiveCert(cert)}
                className="inline-flex items-center gap-xs rounded-full bg-surface-container text-text-primary border border-border px-md py-2 font-label text-label-sm hover:border-primary transition-colors duration-fast shrink-0"
              >
                <span
                  className="material-symbols-outlined text-body-sm"
                  aria-hidden="true"
                >
                  picture_as_pdf
                </span>
                <span>View Certificate</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeCert ? (
        <div
          className="fixed inset-0 z-50 bg-text-primary/60 backdrop-blur-sm flex items-center justify-center p-md md:p-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[85vh] bg-surface border border-border rounded-xl shadow-lg overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-lg py-md border-b border-border flex flex-wrap items-center justify-between gap-md shrink-0">
              <div className="flex flex-col">
                <h2
                  id="cert-modal-title"
                  className="font-title text-title-md text-text-primary"
                >
                  {activeCert.title}
                </h2>
                <p className="font-label text-label-sm text-text-secondary">
                  {activeCert.badge} • {activeCert.metaLeftValue}
                </p>
              </div>

              <div className="flex items-center gap-sm shrink-0">
                {driveUrls ? (
                  <a
                    href={driveUrls.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-xs rounded-full bg-surface text-text-primary border border-border px-md py-2 font-label text-label-sm hover:border-primary transition-colors duration-fast"
                  >
                    <span
                      className="material-symbols-outlined text-body-sm"
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                    <span>Open in Drive</span>
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-md py-2 font-label text-label-sm hover:opacity-90 transition-opacity duration-fast"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="bg-surface-container p-md flex-1 min-h-0 overflow-hidden">
              <div className="bg-surface border border-border rounded-lg overflow-hidden h-full">
                {driveUrls ? (
                  <iframe
                    src={driveUrls.previewUrl}
                    title="Read-only Certificate PDF viewer"
                    className="w-full h-[55vh] md:h-[62vh] border-0"
                    loading="lazy"
                    allow="autoplay"
                  />
                ) : (
                  <div className="p-xl text-center font-body text-body-sm text-text-secondary">
                    No certificate PDF URL is linked yet. Add a Google Drive PDF URL in the Admin Dashboard to preview it here.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
