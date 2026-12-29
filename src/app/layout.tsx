import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBottomCta } from "@/components/MobileBottomCta";
import { LiveSync } from "@/components/LiveSync";
import { getSiteSettings } from "@/lib/store";

export const metadata: Metadata = {
  title: "A1 Forensics — Qualified. Objective. Court-Ready.",
  description:
    "A1 Forensics delivers scientific evidence examination and expert witness testimony for lawyers, insurance companies, law enforcement, and corporate legal teams.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className="antialiased">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-text-primary font-body min-h-screen flex flex-col">
        <LiveSync />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer settings={settings} />
        <MobileBottomCta />
      </body>
    </html>
  );
}
