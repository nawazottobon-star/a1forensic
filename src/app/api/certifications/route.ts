import {
  addCertification,
  deleteCertification,
  getCertifications,
} from "@/lib/store";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";
import type { Certification } from "@/lib/types";

export function OPTIONS() {
  return optionsCors();
}

export async function GET() {
  const certifications = await getCertifications();
  return jsonWithCors({ certifications });
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as Partial<Certification>;
    if (!body.title || !body.description) {
      return jsonWithCors(
        { error: "title and description are required." },
        400
      );
    }

    const cert: Certification = {
      id: body.id || `cert-${Date.now()}`,
      icon: body.icon || "verified",
      badge: body.badge || "Accreditation",
      title: body.title,
      description: body.description,
      metaLeftLabel: body.metaLeftLabel || "Certificate No.",
      metaLeftValue: body.metaLeftValue || "N/A",
      metaRightLabel: body.metaRightLabel || "Scope",
      metaRightValue: body.metaRightValue || "Forensic Testing",
    };

    const created = await addCertification(cert);
    return jsonWithCors({ ok: true, certification: created }, 201);
  } catch {
    return jsonWithCors({ error: "Invalid request payload." }, 400);
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return jsonWithCors({ error: "id query parameter is required." }, 400);
  }
  const certifications = await deleteCertification(id);
  return jsonWithCors({ ok: true, certifications });
}
