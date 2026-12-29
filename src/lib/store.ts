import { promises as fs } from "fs";
import path from "path";
import { decryptText, encryptText } from "./crypto";
import {
  DEFAULT_BLOG_POSTS,
  DEFAULT_CERTIFICATIONS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from "./defaults";
import type {
  BlogArticle,
  CaseInquiry,
  Certification,
  ServiceDiscipline,
  SiteSettings,
} from "./types";

interface LocalDatabase {
  lastUpdated?: string;
  settings: SiteSettings;
  services: ServiceDiscipline[];
  articles: BlogArticle[];
  cases: CaseInquiry[];
  certifications: Certification[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

let memoryDb: LocalDatabase = {
  lastUpdated: new Date(0).toISOString(),
  settings: DEFAULT_SITE_SETTINGS,
  services: DEFAULT_SERVICES,
  articles: DEFAULT_BLOG_POSTS,
  cases: [],
  certifications: DEFAULT_CERTIFICATIONS,
};

function hasSupabase(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

function supabaseHeaders(): Record<string, string> {
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

function supabaseUrl(table: string, query = ""): string {
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
  return `${base}/rest/v1/${table}${query}`;
}

async function readLocalDb(): Promise<LocalDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalDatabase>;
    memoryDb = {
      lastUpdated: parsed.lastUpdated || memoryDb.lastUpdated,
      settings: parsed.settings || DEFAULT_SITE_SETTINGS,
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_SERVICES,
      articles:
        Array.isArray(parsed.articles) && parsed.articles.length > 0
          ? parsed.articles
          : DEFAULT_BLOG_POSTS,
      cases: Array.isArray(parsed.cases) ? parsed.cases : [],
      certifications:
        Array.isArray(parsed.certifications) && parsed.certifications.length > 0
          ? parsed.certifications
          : DEFAULT_CERTIFICATIONS,
    };
    return memoryDb;
  } catch {
    return memoryDb;
  }
}

async function writeLocalDb(db: LocalDatabase): Promise<void> {
  db.lastUpdated = new Date().toISOString();
  memoryDb = db;
  try {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  } catch {
    // Fallback gracefully in read-only serverless environments
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("forensic_settings", "?id=eq.default&select=*&limit=1"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          location?: string;
          short_location?: string;
          email?: string;
          phone?: string;
          whatsapp?: string;
          whatsapp_message?: string;
          hours?: string;
          short_hours?: string;
        }>;
        if (rows.length > 0) {
          const r = rows[0];
          return {
            location: r.location ?? DEFAULT_SITE_SETTINGS.location,
            shortLocation: r.short_location ?? DEFAULT_SITE_SETTINGS.shortLocation,
            email: r.email ?? DEFAULT_SITE_SETTINGS.email,
            phone: r.phone ?? DEFAULT_SITE_SETTINGS.phone,
            whatsapp: r.whatsapp ?? DEFAULT_SITE_SETTINGS.whatsapp,
            whatsappMessage:
              r.whatsapp_message ?? DEFAULT_SITE_SETTINGS.whatsappMessage,
            hours: r.hours ?? DEFAULT_SITE_SETTINGS.hours,
            shortHours: r.short_hours ?? DEFAULT_SITE_SETTINGS.shortHours,
          };
        }
      }
    } catch {
      // Fallback to local/default
    }
  }
  const db = await readLocalDb();
  return db.settings;
}

export async function updateSiteSettings(
  patch: Partial<SiteSettings>
): Promise<SiteSettings> {
  const current = await getSiteSettings();
  const updated: SiteSettings = { ...current, ...patch };

  if (hasSupabase()) {
    try {
      await fetch(supabaseUrl("forensic_settings"), {
        method: "POST",
        headers: {
          ...supabaseHeaders(),
          Prefer: "resolution=merge-duplicates,return=representation",
        },
        body: JSON.stringify({
          id: "default",
          location: updated.location,
          short_location: updated.shortLocation,
          email: updated.email,
          phone: updated.phone,
          whatsapp: updated.whatsapp,
          whatsapp_message: updated.whatsappMessage ?? "",
          hours: updated.hours,
          short_hours: updated.shortHours,
        }),
      });
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.settings = updated;
  await writeLocalDb(db);
  return updated;
}

export async function getServices(): Promise<ServiceDiscipline[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("forensic_services", "?select=*&order=sort_order.asc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          id: string;
          slug: string;
          pill_label?: string;
          title: string;
          home_title?: string;
          subtitle: string;
          icon: string;
          cta_label?: string;
          items: ServiceDiscipline["items"];
        }>;
        if (rows.length > 0) {
          return rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            pillLabel: r.pill_label || r.title,
            title: r.title,
            homeTitle: r.home_title,
            subtitle: r.subtitle,
            icon: r.icon || "science",
            ctaLabel: r.cta_label || "Submit a case",
            items: Array.isArray(r.items) ? r.items : [],
          }));
        }
      }
    } catch {
      // Fallback to local/default
    }
  }
  const db = await readLocalDb();
  return db.services;
}

export async function replaceServices(
  services: ServiceDiscipline[]
): Promise<ServiceDiscipline[]> {
  if (hasSupabase()) {
    try {
      await fetch(supabaseUrl("forensic_services", "?id=not.is.null"), {
        method: "DELETE",
        headers: supabaseHeaders(),
      });
      if (services.length > 0) {
        await fetch(supabaseUrl("forensic_services"), {
          method: "POST",
          headers: supabaseHeaders(),
          body: JSON.stringify(
            services.map((s, idx) => ({
              id: s.id,
              slug: s.slug,
              pill_label: s.pillLabel,
              title: s.title,
              home_title: s.homeTitle ?? null,
              subtitle: s.subtitle,
              icon: s.icon,
              cta_label: s.ctaLabel,
              items: s.items,
              sort_order: idx,
            }))
          ),
        });
      }
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.services = services;
  await writeLocalDb(db);
  return services;
}

export async function addServiceDiscipline(
  discipline: ServiceDiscipline
): Promise<ServiceDiscipline[]> {
  if (hasSupabase()) {
    try {
      const existing = await getServices();
      await fetch(supabaseUrl("forensic_services"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: discipline.id,
          slug: discipline.slug,
          pill_label: discipline.pillLabel,
          title: discipline.title,
          home_title: discipline.homeTitle ?? null,
          subtitle: discipline.subtitle,
          icon: discipline.icon,
          cta_label: discipline.ctaLabel,
          items: discipline.items,
          sort_order: existing.length,
        }),
      });
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.services = [...db.services, discipline];
  await writeLocalDb(db);
  return db.services;
}

export async function getArticles(): Promise<BlogArticle[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("forensic_articles", "?select=*&order=id.desc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          id: string;
          title: string;
          category: string;
          author: string;
          date: string;
          read_time?: string;
          drive_id?: string;
          summary: string;
        }>;
        if (rows.length > 0) {
          return rows.map((r) => ({
            id: r.id,
            title: r.title,
            category: r.category,
            author: r.author,
            date: r.date,
            readTime: r.read_time || "Read-only PDF",
            driveId: r.drive_id || "",
            summary: r.summary,
          }));
        }
      }
    } catch {
      // Fallback to local/default
    }
  }
  const db = await readLocalDb();
  return db.articles;
}

export async function addArticle(article: BlogArticle): Promise<BlogArticle> {
  if (hasSupabase()) {
    try {
      await fetch(supabaseUrl("forensic_articles"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: article.id,
          title: article.title,
          category: article.category,
          author: article.author,
          date: article.date,
          read_time: article.readTime,
          drive_id: article.driveId,
          summary: article.summary,
        }),
      });
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.articles = [article, ...db.articles];
  await writeLocalDb(db);
  return article;
}

export async function updateArticle(
  id: string,
  patch: Partial<BlogArticle> & {
    read_time?: string;
    drive_id?: string;
  }
): Promise<BlogArticle | null> {
  const articles = await getArticles();
  const existing = articles.find((a) => a.id === id);
  if (!existing) return null;

  const updated: BlogArticle = {
    ...existing,
    title: patch.title ?? existing.title,
    category: patch.category ?? existing.category,
    author: patch.author ?? existing.author,
    date: patch.date ?? existing.date,
    readTime: patch.read_time ?? patch.readTime ?? existing.readTime,
    driveId: patch.drive_id ?? patch.driveId ?? existing.driveId,
    summary: patch.summary ?? existing.summary,
  };

  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("forensic_articles", `?id=eq.${encodeURIComponent(id)}`),
        {
          method: "PATCH",
          headers: supabaseHeaders(),
          body: JSON.stringify({
            title: updated.title,
            category: updated.category,
            author: updated.author,
            date: updated.date,
            read_time: updated.readTime,
            drive_id: updated.driveId,
            summary: updated.summary,
          }),
        }
      );
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.articles = db.articles.map((a) => (a.id === id ? updated : a));
  await writeLocalDb(db);
  return updated;
}

export async function deleteArticle(id: string): Promise<BlogArticle[]> {
  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("forensic_articles", `?id=eq.${encodeURIComponent(id)}`),
        {
          method: "DELETE",
          headers: supabaseHeaders(),
        }
      );
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.articles = db.articles.filter((a) => a.id !== id);
  await writeLocalDb(db);
  return db.articles;
}

interface SupabaseCaseRow {
  id: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  discipline: string;
  summary: string;
  status: CaseInquiry["status"];
  created_at: string;
}

export async function getCaseInquiries(): Promise<CaseInquiry[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("forensic_cases", "?select=*&order=created_at.desc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as SupabaseCaseRow[];
        return rows.map((row) => ({
          id: row.id,
          fullName: decryptText(row.full_name),
          organization: decryptText(row.organization || ""),
          email: decryptText(row.email),
          phone: decryptText(row.phone),
          discipline: row.discipline,
          summary: decryptText(row.summary),
          status: row.status,
          createdAt: row.created_at,
        }));
      }
    } catch {
      // Fallback to local
    }
  }
  const db = await readLocalDb();
  return db.cases;
}

export async function addCaseInquiry(
  input: Omit<CaseInquiry, "id" | "status" | "createdAt">
): Promise<CaseInquiry> {
  const newCase: CaseInquiry = {
    id: `case-${Date.now()}`,
    ...input,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (hasSupabase()) {
    try {
      await fetch(supabaseUrl("forensic_cases"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: newCase.id,
          full_name: encryptText(newCase.fullName),
          organization: encryptText(newCase.organization),
          email: encryptText(newCase.email),
          phone: encryptText(newCase.phone),
          discipline: newCase.discipline,
          summary: encryptText(newCase.summary),
          status: newCase.status,
          created_at: newCase.createdAt,
        }),
      });
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.cases = [newCase, ...db.cases];
  await writeLocalDb(db);
  return newCase;
}

export async function getDataVersion(): Promise<string> {
  const db = await readLocalDb();
  return db.lastUpdated || "0";
}

export async function getCaseInquiryById(
  id: string
): Promise<CaseInquiry | null> {
  const cases = await getCaseInquiries();
  return cases.find((c) => c.id === id) || null;
}

export async function updateCaseInquiryStatus(
  id: string,
  status: CaseInquiry["status"]
): Promise<CaseInquiry | null> {
  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("forensic_cases", `?id=eq.${encodeURIComponent(id)}`),
        {
          method: "PATCH",
          headers: supabaseHeaders(),
          body: JSON.stringify({ status }),
        }
      );
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  let updated: CaseInquiry | null = null;
  db.cases = db.cases.map((c) => {
    if (c.id === id) {
      updated = { ...c, status };
      return updated;
    }
    return c;
  });
  if (updated) {
    await writeLocalDb(db);
  }
  return updated;
}

export async function getCertifications(): Promise<Certification[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("forensic_certifications", "?select=*&order=id.asc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          id: string;
          title: string;
          issuer?: string;
          year?: string;
          credential_id?: string;
          description: string;
          drive_id?: string;
        }>;
        if (rows.length > 0) {
          return rows.map((r) => ({
            id: r.id,
            icon: "verified",
            badge: r.issuer || "Accreditation",
            title: r.title,
            description: r.description,
            metaLeftLabel: "Certificate No.",
            metaLeftValue: r.credential_id || "N/A",
            metaRightLabel: "Year / Scope",
            metaRightValue: r.year || "Forensic Testing",
            documentUrl: r.drive_id || "",
          }));
        }
      }
    } catch {
      // Fallback to local/default
    }
  }
  const db = await readLocalDb();
  return db.certifications;
}

export async function addCertification(
  cert: Certification
): Promise<Certification> {
  if (hasSupabase()) {
    try {
      await fetch(supabaseUrl("forensic_certifications"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: cert.id,
          title: cert.title,
          issuer: cert.badge,
          year: cert.metaRightValue,
          credential_id: cert.metaLeftValue,
          description: cert.description,
          drive_id: cert.documentUrl || "",
        }),
      });
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.certifications = [...db.certifications, cert];
  await writeLocalDb(db);
  return cert;
}

export async function updateCertification(
  id: string,
  patch: Partial<Certification> & {
    issuer?: string;
    year?: string;
    credential_id?: string;
    drive_id?: string;
  }
): Promise<Certification | null> {
  const certs = await getCertifications();
  const existing = certs.find((c) => c.id === id);
  if (!existing) return null;

  const updated: Certification = {
    ...existing,
    title: patch.title ?? existing.title,
    description: patch.description ?? existing.description,
    badge: patch.issuer ?? patch.badge ?? existing.badge,
    metaLeftValue:
      patch.credential_id ?? patch.metaLeftValue ?? existing.metaLeftValue,
    metaRightValue: patch.year ?? patch.metaRightValue ?? existing.metaRightValue,
    documentUrl:
      patch.drive_id ?? patch.documentUrl ?? existing.documentUrl ?? "",
  };

  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("forensic_certifications", `?id=eq.${encodeURIComponent(id)}`),
        {
          method: "PATCH",
          headers: supabaseHeaders(),
          body: JSON.stringify({
            title: updated.title,
            issuer: updated.badge,
            year: updated.metaRightValue,
            credential_id: updated.metaLeftValue,
            description: updated.description,
            drive_id: updated.documentUrl || "",
          }),
        }
      );
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.certifications = db.certifications.map((c) => (c.id === id ? updated : c));
  await writeLocalDb(db);
  return updated;
}

export async function deleteCertification(
  id: string
): Promise<Certification[]> {
  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("forensic_certifications", `?id=eq.${encodeURIComponent(id)}`),
        {
          method: "DELETE",
          headers: supabaseHeaders(),
        }
      );
    } catch {
      // Continue to local write
    }
  }

  const db = await readLocalDb();
  db.certifications = db.certifications.filter((c) => c.id !== id);
  await writeLocalDb(db);
  return db.certifications;
}
