export interface ServiceSubItem {
  id: string;
  title: string;
  description: string;
  homeTitle?: string;
  homeDescription?: string;
}

export interface ServiceDiscipline {
  id: string;
  slug: string;
  pillLabel: string;
  title: string;
  homeTitle?: string;
  subtitle: string;
  icon: string;
  ctaLabel: string;
  items: ServiceSubItem[];
}

export interface SiteSettings {
  location: string;
  shortLocation: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappMessage?: string;
  hours: string;
  shortHours: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category:
    | "Digital Forensics"
    | "Document Examination"
    | "Fingerprints"
    | "Legal Standards"
    | string;
  author: string;
  date: string;
  readTime: string;
  driveId: string;
  summary: string;
}

export interface CaseInquiry {
  id: string;
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  discipline: string;
  summary: string;
  status: "new" | "in_review" | "closed";
  createdAt: string;
}

export interface Certification {
  id: string;
  icon: string;
  badge: string;
  title: string;
  description: string;
  metaLeftLabel: string;
  metaLeftValue: string;
  metaRightLabel: string;
  metaRightValue: string;
  documentUrl?: string;
}
