import { promises as fs } from "fs";
import path from "path";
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
      const res = await fetch(supabaseUrl("site_settings", "?select=*&limit=1"), {
        headers: supabaseHeaders(),
        cache: "no-store",
      });
      if (res.ok) {
        const rows = (await res.json()) as SiteSettings[];
        if (rows.length > 0) return rows[0];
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
      await fetch(supabaseUrl("site_settings", "?id=eq.1"), {
        method: "PATCH",
        headers: { ...supabaseHeaders(), Prefer: "return=representation" },
        body: JSON.stringify(updated),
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
        supabaseUrl("services", "?select=*&order=id.asc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as ServiceDiscipline[];
        if (rows.length > 0) return rows;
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
  const db = await readLocalDb();
  db.services = services;
  await writeLocalDb(db);
  return services;
}

export async function addServiceDiscipline(
  discipline: ServiceDiscipline
): Promise<ServiceDiscipline[]> {
  const db = await readLocalDb();
  db.services = [...db.services, discipline];
  await writeLocalDb(db);
  return db.services;
}

export async function getArticles(): Promise<BlogArticle[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("blog_articles", "?select=*&order=id.desc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as BlogArticle[];
        if (rows.length > 0) return rows;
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
      await fetch(supabaseUrl("blog_articles"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify(article),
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

export async function deleteArticle(id: string): Promise<BlogArticle[]> {
  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("blog_articles", `?id=eq.${encodeURIComponent(id)}`),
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

export async function getCaseInquiries(): Promise<CaseInquiry[]> {
  if (hasSupabase()) {
    try {
      const res = await fetch(
        supabaseUrl("case_inquiries", "?select=*&order=created_at.desc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        return (await res.json()) as CaseInquiry[];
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
      await fetch(supabaseUrl("case_inquiries"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify({
          id: newCase.id,
          full_name: newCase.fullName,
          organization: newCase.organization,
          email: newCase.email,
          phone: newCase.phone,
          discipline: newCase.discipline,
          summary: newCase.summary,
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
        supabaseUrl("case_inquiries", `?id=eq.${encodeURIComponent(id)}`),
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
        supabaseUrl("certifications", "?select=*&order=id.asc"),
        {
          headers: supabaseHeaders(),
          cache: "no-store",
        }
      );
      if (res.ok) {
        const rows = (await res.json()) as Certification[];
        if (rows.length > 0) return rows;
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
      await fetch(supabaseUrl("certifications"), {
        method: "POST",
        headers: supabaseHeaders(),
        body: JSON.stringify(cert),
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

export async function deleteCertification(
  id: string
): Promise<Certification[]> {
  if (hasSupabase()) {
    try {
      await fetch(
        supabaseUrl("certifications", `?id=eq.${encodeURIComponent(id)}`),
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
