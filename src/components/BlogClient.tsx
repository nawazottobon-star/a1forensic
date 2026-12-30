"use client";

import { useEffect, useMemo, useState } from "react";
import type { BlogArticle } from "@/lib/types";
import { ForensicBackdrop } from "@/components/ForensicBackdrop";
import { BreakableText } from "@/components/BreakableText";

const CATEGORIES = [
  "All",
  "Digital Forensics",
  "Document Examination",
  "Fingerprints",
  "Legal Standards",
] as const;

function getDriveUrls(driveId: string): { viewUrl: string; previewUrl: string } {
  const trimmed = driveId.trim();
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

export function BlogClient({
  initialPosts,
}: {
  initialPosts: BlogArticle[];
}) {
  const [posts] = useState<BlogArticle[]>(initialPosts);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Reader modal state
  const [activePost, setActivePost] = useState<BlogArticle | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activePost) {
        setActivePost(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

  useEffect(() => {
    document.body.style.overflow = activePost ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activePost]);

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeFilter === "All" || post.category === activeFilter;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, activeFilter, searchQuery]);

  const isSample = activePost?.driveId.startsWith("SAMPLE_");
  const driveUrls = activePost ? getDriveUrls(activePost.driveId) : null;

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden py-16 px-xl bg-surface-dim border-b border-border">
        <ForensicBackdrop variant="grid" />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-md">
          <span className="inline-flex items-center self-start rounded-full bg-surface text-text-primary border border-border px-3 py-1 font-label text-label-sm">
            Forensic Insights • Read-Only PDF Library
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-text-primary text-balance">
            Research &amp; Legal Briefings
          </h1>
          <p className="font-body text-body-md text-text-secondary max-w-2xl prose-justify">
            Practical guides on BSA 2023 evidence standards, questioned
            document examination, fingerprint verification, and digital chain of
            custody—hosted as read-only PDFs via Google Drive.
          </p>
        </div>
      </section>

      {/* Category Filters, Search & Articles */}
      <section className="py-16 px-xl">
        <div className="max-w-6xl mx-auto flex flex-col gap-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
            <div
              className="flex overflow-x-auto pb-1 md:pb-0 md:flex-wrap items-center gap-sm"
              role="group"
              aria-label="Filter articles by discipline"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFilter(cat)}
                    className={
                      isActive
                        ? "shrink-0 rounded-full bg-primary text-on-primary px-md py-1.5 font-label text-label-sm"
                        : "shrink-0 rounded-full bg-surface-container text-text-primary border border-border px-md py-1.5 font-label text-label-sm hover:border-primary"
                    }
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <span
                className="material-symbols-outlined text-body-md text-text-secondary absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles or authors..."
                aria-label="Search articles"
                className="w-full rounded-full border border-border bg-surface pl-10 pr-md py-2 font-body text-body-sm text-text-primary"
              />
            </div>
          </div>

          {visiblePosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
              {visiblePosts.map((post, idx) => (
                <article
                  key={post.id}
                  style={{ "--stack-index": idx } as React.CSSProperties}
                  className="mobile-stack-card h-full bg-surface border border-border rounded-xl p-lg shadow-sm flex flex-col justify-between gap-lg"
                >
                  <div className="flex flex-col gap-sm">
                    <div className="flex items-center justify-between gap-sm">
                      <span className="rounded-full bg-surface-container text-text-primary px-3 py-0.5 font-label text-label-sm">
                        {post.category}
                      </span>
                      <span className="font-label text-label-sm text-text-secondary">
                        {post.date}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-text-primary line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="font-body text-body-sm text-text-secondary prose-justify line-clamp-3">
                      <BreakableText text={post.summary} />
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-md pt-md border-t border-border-subtle">
                    <span className="font-label text-label-sm text-text-secondary">
                      By {post.author}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-xs rounded-full bg-surface-container text-text-primary border border-border px-md py-1.5 font-label text-label-sm hover:border-primary transition-colors duration-fast"
                    >
                      <span
                        className="material-symbols-outlined text-body-sm"
                        aria-hidden="true"
                      >
                        picture_as_pdf
                      </span>
                      <span>Read PDF</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface-dim border border-border rounded-xl p-xl text-center flex flex-col items-center gap-sm">
              <span
                className="material-symbols-outlined text-headline-md text-text-secondary"
                aria-hidden="true"
              >
                description
              </span>
              <p className="font-title text-title-lg text-text-primary">
                No matching briefings found
              </p>
              <p className="font-body text-body-sm text-text-secondary">
                Try clearing the search query or selecting “All” disciplines.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Read-Only Google Drive PDF Reader Modal */}
      {activePost && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
          className="fixed inset-0 z-50 bg-primary/60 flex items-center justify-center p-md md:p-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reader-title"
        >
          <div className="bg-surface border border-border rounded-xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-lg">
            <div className="px-lg py-md border-b border-border bg-surface-dim flex flex-col md:flex-row md:items-center justify-between gap-md shrink-0">
              <div className="flex flex-col gap-xs">
                <div className="flex flex-wrap items-center gap-sm">
                  <span className="rounded-full bg-surface text-text-primary border border-border px-3 py-0.5 font-label text-label-sm">
                    {activePost.category}
                  </span>
                  <span className="inline-flex items-center gap-xs font-label text-label-sm text-text-secondary">
                    <span
                      className="material-symbols-outlined text-body-sm"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <span>Read-only PDF (Google Drive)</span>
                  </span>
                </div>
                <h2
                  id="reader-title"
                  className="font-title text-title-lg text-text-primary"
                >
                  {activePost.title}
                </h2>
                <p className="font-label text-label-sm text-text-secondary">
                  By {activePost.author} • {activePost.date} •{" "}
                  {activePost.readTime || "Read-only PDF"}
                </p>
              </div>

              <div className="flex items-center gap-sm shrink-0">
                <a
                  href={isSample || !driveUrls ? "#" : driveUrls.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={isSample ? "true" : undefined}
                  className={`inline-flex items-center gap-xs rounded-full bg-surface text-text-primary border border-border px-md py-2 font-label text-label-sm hover:border-primary transition-colors duration-fast ${
                    isSample ? "opacity-50 pointer-events-none" : ""
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-body-sm"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                  <span>Open in Drive</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-md py-2 font-label text-label-sm hover:opacity-90 transition-opacity duration-fast"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="bg-surface-container p-md">
              <div className="bg-surface border border-border rounded-lg overflow-hidden">
                {!isSample && driveUrls ? (
                  <iframe
                    src={driveUrls.previewUrl}
                    title="Read-only Google Drive PDF viewer"
                    className="w-full h-[55vh] md:h-[62vh] border-0"
                    loading="lazy"
                    allow="autoplay"
                  />
                ) : (
                  <div className="p-xl max-w-2xl mx-auto flex flex-col gap-md">
                    <span className="inline-flex items-center self-start rounded-full bg-surface-container text-text-primary px-3 py-1 font-label text-label-sm">
                      Google Drive PDF Briefing
                    </span>
                    <h3 className="font-headline text-headline-sm text-text-primary">
                      {activePost.title}
                    </h3>
                    <p className="font-body text-body-md text-text-secondary">
                      {activePost.summary}
                    </p>
                    <div className="bg-surface-dim border border-border rounded-lg p-md flex flex-col gap-xs">
                      <span className="font-label text-label-sm font-medium text-text-primary">
                        Read-only PDF Briefing
                      </span>
                      <p className="font-body text-body-sm text-text-secondary">
                        This briefing is managed via the A1 Forensics Admin
                        Dashboard. Once a Google Drive PDF file ID is linked, it
                        streams here in read-only mode.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
