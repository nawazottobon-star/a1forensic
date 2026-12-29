import type {
  BlogArticle,
  Certification,
  ServiceDiscipline,
  SiteSettings,
} from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  location: "New Revenue Colony, Anantapur, AP 515001",
  shortLocation: "Anantapur, AP 515001 (Pan-India)",
  email: "",
  phone: "+91 63023 34735",
  whatsapp: "+91 63023 34735",
  whatsappMessage:
    "Hello A1 Forensics, I am reaching out from your official website regarding a forensic examination and case inquiry.",
  hours: "Monday – Saturday, 09:30 – 18:00 IST",
  shortHours: "Mon–Sat, 9:30–18:00",
};

export const DEFAULT_SERVICES: ServiceDiscipline[] = [
  {
    id: "qde",
    slug: "qde",
    pillLabel: "Document (QDE)",
    title: "Questioned Document Examination (QDE)",
    subtitle:
      "Scientific verification of signatures, handwriting, and physical document integrity.",
    icon: "draw",
    ctaLabel: "Submit document exhibit",
    items: [
      {
        id: "qde-signature",
        title: "Signature Examination & Comparison (1:1 & 1:N)",
        description:
          "Authorship verification, detection of traced, simulated, or disguised signatures, natural variation assessment, and multi-suspect screening against submitted specimen pools.",
        homeDescription:
          "Authorship verification, traced or disguised signature detection, and multi-suspect screening.",
      },
      {
        id: "qde-handwriting",
        title: "Handwriting Examination & Comparison (1:1 & 1:N)",
        homeTitle: "Handwriting Examination & Comparison",
        description:
          "Detailed stroke sequence, pen-movement direction, allograph grouping, and class/individual characteristic analysis across Roman and Devanagari scripts.",
        homeDescription:
          "Stroke sequence, pen-movement direction, and allograph analysis across Roman and Devanagari scripts.",
      },
      {
        id: "qde-physical",
        title: "Non-Destructive Physical Document Examination",
        homeTitle: "Non-Destructive Physical Inspection",
        description:
          "Optical and microscopic inspection for alterations, additions, chemical/mechanical erasures, obliterations, indented impressions (via oblique lighting), UV/IR ink luminescence differences, and intersecting stroke sequences.",
        homeDescription:
          "Optical examination for alterations, erasures, oblique-light indented impressions, and UV/IR ink differences.",
      },
    ],
  },
  {
    id: "fingerprints",
    slug: "fingerprints",
    pillLabel: "Fingerprints",
    title: "Fingerprint Analysis & Identification",
    subtitle:
      "Latent print recovery, friction ridge analysis, and verified 1:1 or 1:N comparison.",
    icon: "fingerprint",
    ctaLabel: "Request fingerprint analysis",
    items: [
      {
        id: "fp-collection",
        title: "Fingerprint Collection & Recording",
        description:
          "Ten-print rolled and plain impression recording on standard cards, alongside latent fingerprint development, lifting, and photographic documentation from physical exhibits.",
        homeDescription:
          "Ten-print rolled and plain card recording, latent print development, lifting, and exhibit photography.",
      },
      {
        id: "fp-minutiae",
        title: "Friction Ridge & Minutiae Analysis",
        description:
          "Level 1 (pattern), Level 2 (minutiae points/ridge counting), and Level 3 (pore/edgeoscopy) structural examination.",
        homeDescription:
          "Level 1 pattern, Level 2 minutiae and ridge counting, and Level 3 pore/edgeoscopy examination.",
      },
      {
        id: "fp-comparison",
        title: "Fingerprint Comparison (1:1 & 1:N)",
        description:
          "Identity verification against known control prints and 1:N matching across case-specific suspect pools.",
        homeDescription:
          "Identity verification against known control prints and 1:N matching across case suspect pools.",
      },
    ],
  },
  {
    id: "digital",
    slug: "digital",
    pillLabel: "Digital Forensics",
    title: "Digital Forensics",
    subtitle:
      "ISO/IEC 27037 compliant acquisition, endpoint extraction, and Section 63 BSA 2023 certification.",
    icon: "devices",
    ctaLabel: "Request digital extraction",
    items: [
      {
        id: "df-imaging",
        title: "Forensic Imaging & Storage Media Analysis",
        homeTitle: "Forensic Imaging & Storage Media",
        description:
          "Write-blocked bit-stream acquisition (E01/RAW), cryptographic hash verification (SHA-256), file carving/deleted data recovery, and file-system metadata reconstruction compliant with ISO/IEC 27037 and Section 63 of BSA 2023.",
        homeDescription:
          "Write-blocked E01/RAW acquisition, SHA-256 hash verification, and deleted file carving per ISO/IEC 27037.",
      },
      {
        id: "df-mobile",
        title: "Mobile & Endpoint Logical/File-System Extraction",
        homeTitle: "Mobile, Network & Malware Triage",
        description:
          "Extraction and parsing of call logs, messaging databases, location artifacts, and device metadata under documented chain-of-custody protocols.",
        homeDescription:
          "Endpoint call/message extraction, server and PCAP log timelines, and IOC malware analysis.",
      },
      {
        id: "df-network",
        title: "Network & Server Log Analysis",
        description:
          "Examination of firewall, router, proxy, server, and authentication logs alongside PCAP traffic for timeline reconstruction and incident attribution.",
      },
      {
        id: "df-malware",
        title: "Malware Triage & Analysis",
        description:
          "Static and dynamic analysis of suspicious executables and scripts to extract Indicators of Compromise (IOCs), network callbacks, and persistence mechanisms.",
      },
      {
        id: "df-certification",
        title: "Electronic Evidence Certification Support",
        homeTitle: "Electronic Evidence Certification",
        description:
          "Cryptographic hash reporting and Part B technical expert certification for electronic records under Section 63(4) of BSA 2023.",
        homeDescription:
          "Cryptographic hash reporting and Part B technical certification under Section 63(4) of BSA 2023.",
      },
    ],
  },
  {
    id: "legal",
    slug: "legal",
    pillLabel: "Legal Consultation",
    title: "Legal Consultation & Expert Witness Services",
    homeTitle: "Legal Consultation & Expert Witness",
    subtitle:
      "Independent forensic opinions, rebuttal audits, and courtroom testimony across proceedings.",
    icon: "gavel",
    ctaLabel: "Book expert consultation",
    items: [
      {
        id: "legal-reports",
        title: "Court-Admissible Expert Reports",
        description:
          "Comprehensive scientific opinions supported by annotated comparison charts and photographic enlargements under Section 39 of BSA 2023.",
        homeDescription:
          "Scientific opinions with annotated comparison charts and photographic enlargements under Section 39 of BSA 2023.",
      },
      {
        id: "legal-review",
        title: "Independent Forensic Report Review",
        description:
          "Technical audit and rebuttal analysis of opposing or government laboratory reports across QDE, Fingerprints, biological evidence, physical and engineering forensics and Digital Forensics.",
        homeDescription:
          "Technical audit and rebuttal of opposing or government laboratory reports across forensic disciplines.",
      },
      {
        id: "legal-litigation",
        title: "Advocate Litigation Support & Deposition",
        description:
          "Drafting targeted cross-examination questions for legal counsel and appearing for courtroom testimony across civil, commercial, and criminal proceedings.",
        homeDescription:
          "Targeted cross-examination question drafting and sworn courtroom testimony in civil and criminal matters.",
      },
    ],
  },
  {
    id: "insurance",
    slug: "insurance",
    pillLabel: "Insurance Claims",
    title: "Insurance Claim Evidence Collection",
    subtitle:
      "Structured field intake, digital preservation, and authenticity screening for insurers and surveyors.",
    icon: "inventory_2",
    ctaLabel: "Request claim evidence collection",
    items: [
      {
        id: "ins-intake",
        title: "On-Site & Documentary Exhibit Intake",
        description:
          "Structured collection, tamper-evident sealing, and photographic documentation of claim files, policy records, and disputed hospital or repair bills.",
        homeDescription:
          "Structured collection, sealing, and photographic documentation of claim files, policy records, and disputed bills.",
      },
      {
        id: "ins-telematics",
        title: "Digital & Telematics Preservation",
        description:
          "Hash-verified extraction of CCTV footage, dashcam/telematics logs, and digital claim correspondence compliant with Section 63(4) of BSA 2023.",
        homeDescription:
          "Hash-verified extraction of CCTV footage, dashcam/telematics logs, and claim correspondence under BSA 2023.",
      },
      {
        id: "ins-fraud",
        title: "Fraud & Authenticity Triage",
        description:
          "Rapid forensic screening for fabricated invoices, altered medical records, metadata tampering, and forged claimant or witness signatures.",
        homeDescription:
          "Rapid screening for fabricated invoices, altered medical records, and forged claimant signatures for insurers.",
      },
    ],
  },
];

export const DEFAULT_BLOG_POSTS: BlogArticle[] = [
  {
    id: "bsa-63-part-b",
    title: "Section 63(4) BSA 2023: Preparing Part B Hash Certifications",
    category: "Digital Forensics",
    author: "Abhishek Reddy",
    date: "Dec 2026",
    readTime: "5 min PDF",
    driveId: "SAMPLE_BSA_63_PART_B",
    summary:
      "How SHA-256 cryptographic verification and write-blocked acquisition protect mobile and server exhibits from admissibility challenges in Indian courts.",
  },
  {
    id: "traced-signatures-qde",
    title: "Detecting Traced & Simulated Signatures in Property Disputes",
    category: "Document Examination",
    author: "Rahul",
    date: "Nov 2026",
    readTime: "6 min PDF",
    driveId: "SAMPLE_QDE_SIGNATURES",
    summary:
      "Why line quality, hesitation marks, and oblique-light indentation checks distinguish genuine natural variation from forged instruments.",
  },
  {
    id: "friction-ridge-levels",
    title: "Level 1, 2 & 3 Friction Ridge Features in Latent Print Comparison",
    category: "Fingerprints",
    author: "Rahul",
    date: "Nov 2026",
    readTime: "4 min PDF",
    driveId: "SAMPLE_FINGERPRINT_LEVELS",
    summary:
      "A structured breakdown of pattern classification, minutiae ridge counting, and pore/edgeoscopy in 1:1 and 1:N suspect pool matching.",
  },
  {
    id: "auditing-opposing-reports",
    title: "Auditing Opposing Forensic Reports Under Section 39 BSA 2023",
    category: "Legal Standards",
    author: "Abhishek Reddy",
    date: "Oct 2026",
    readTime: "7 min PDF",
    driveId: "SAMPLE_SEC_39_AUDIT",
    summary:
      "Key methodology and chain-of-custody checkpoints for advocates preparing cross-examination of opposing expert witnesses.",
  },
];

export const DEFAULT_CERTIFICATIONS: Certification[] = [
  {
    id: "iso-17025",
    icon: "verified",
    badge: "Laboratory Competence",
    title: "ISO/IEC 17025:2017 — Testing & Calibration",
    description:
      "International standard governing forensic testing laboratory competence, instrument calibration traceability, and reproducible examination workflows across document, fingerprint, and digital exhibits.",
    metaLeftLabel: "Certificate No.",
    metaLeftValue: "ISO-17025-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "QDE, Prints & Digital",
  },
  {
    id: "iso-27037",
    icon: "shield_lock",
    badge: "Digital Evidence",
    title: "ISO/IEC 27037:2012 — Digital Evidence Handling",
    description:
      "Standardized guidelines for identification, write-blocked acquisition, cryptographic SHA-256 hashing, and preservation of mobile, computer, and cloud-hosted digital evidence.",
    metaLeftLabel: "Reference Code",
    metaLeftValue: "ISO-27037-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "Imaging & Chain of Custody",
  },
  {
    id: "bsa-2023",
    icon: "gavel",
    badge: "Statutory Compliance",
    title: "BSA 2023 — Sec. 39 & Sec. 63(4) Compliance",
    description:
      "All expert opinions and electronic record certifications are structured for admissibility under Bharatiya Sakshya Adhiniyam, 2023, including Part A and Part B hash verification schedules.",
    metaLeftLabel: "Jurisdiction",
    metaLeftValue: "Pan-India Courts",
    metaRightLabel: "Scope",
    metaRightValue: "Expert Witness & Sec. 63(4)",
  },
  {
    id: "iso-9001",
    icon: "fact_check",
    badge: "Quality Management",
    title: "ISO 9001:2015 — Quality Management System",
    description:
      "Documented intake logging, tamper-evident exhibit sealing, dual-examiner peer review, and controlled archival of case files from initial submission to courtroom deposition.",
    metaLeftLabel: "Certificate No.",
    metaLeftValue: "ISO-9001-XXXX",
    metaRightLabel: "Scope",
    metaRightValue: "Peer Review & Archival",
  },
];
