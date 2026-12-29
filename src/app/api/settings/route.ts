import { getSiteSettings, updateSiteSettings } from "@/lib/store";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";
import type { SiteSettings } from "@/lib/types";

export function OPTIONS() {
  return optionsCors();
}

export async function GET() {
  const settings = await getSiteSettings();
  return jsonWithCors({ settings });
}

export async function PUT(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const patch = (await request.json()) as Partial<SiteSettings>;
    const settings = await updateSiteSettings(patch);
    return jsonWithCors({ ok: true, settings });
  } catch {
    return jsonWithCors({ error: "Invalid request payload" }, 400);
  }
}
