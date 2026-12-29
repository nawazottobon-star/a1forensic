import {
  addServiceDiscipline,
  getServices,
  replaceServices,
} from "@/lib/store";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";
import type { ServiceDiscipline } from "@/lib/types";

export function OPTIONS() {
  return optionsCors();
}

export async function GET() {
  const services = await getServices();
  return jsonWithCors({ services });
}

export async function PUT(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as { services?: ServiceDiscipline[] };
    if (!Array.isArray(body.services)) {
      return jsonWithCors({ error: "services array is required" }, 400);
    }
    const services = await replaceServices(body.services);
    return jsonWithCors({ ok: true, services });
  } catch {
    return jsonWithCors({ error: "Invalid request payload" }, 400);
  }
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as Partial<ServiceDiscipline>;
    if (!body.title || !body.subtitle) {
      return jsonWithCors({ error: "title and subtitle are required" }, 400);
    }
    const slug =
      body.slug ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const discipline: ServiceDiscipline = {
      id: body.id || slug,
      slug,
      pillLabel: body.pillLabel || body.title,
      title: body.title,
      homeTitle: body.homeTitle,
      subtitle: body.subtitle,
      icon: body.icon || "science",
      ctaLabel: body.ctaLabel || "Submit a case",
      items: Array.isArray(body.items) ? body.items : [],
    };

    const services = await addServiceDiscipline(discipline);
    return jsonWithCors({ ok: true, services }, 201);
  } catch {
    return jsonWithCors({ error: "Invalid request payload" }, 400);
  }
}
