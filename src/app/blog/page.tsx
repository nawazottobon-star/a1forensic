import type { Metadata } from "next";
import { BlogClient } from "@/components/BlogClient";
import { getArticles } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Forensic Insights & Blog — A1 Forensics",
  description:
    "Practical guides on BSA 2023 evidence standards, questioned document examination, fingerprint verification, and digital chain of custody.",
};

export default async function BlogPage() {
  const articles = await getArticles();
  return <BlogClient initialPosts={articles} />;
}
