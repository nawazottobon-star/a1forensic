import {
  addCaseInquiry,
  getCaseInquiries,
  updateCaseInquiryStatus,
} from "@/lib/store";
import type { CaseInquiry } from "@/lib/types";
import { sendCaseInquiryEmail } from "@/lib/mailer";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";

export function OPTIONS() {
  return optionsCors();
}

export async function GET(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  const cases = await getCaseInquiries();
  return jsonWithCors({ total: cases.length, cases });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      organization?: string;
      email?: string;
      phone?: string;
      discipline?: string;
      summary?: string;
    };

    if (!body.fullName || !body.email || !body.phone || !body.summary) {
      return jsonWithCors(
        { error: "Full name, email, phone, and case summary are required." },
        400
      );
    }

    const inquiry = await addCaseInquiry({
      fullName: body.fullName,
      organization: body.organization || "",
      email: body.email,
      phone: body.phone,
      discipline:
        body.discipline || "Questioned Document Examination (QDE)",
      summary: body.summary,
    });

    let emailSent = false;
    try {
      emailSent = await sendCaseInquiryEmail(inquiry);
    } catch {
      // Do not fail inquiry logging if SMTP is temporarily unreachable
    }

    return jsonWithCors({ ok: true, inquiry, emailSent }, 201);
  } catch {
    return jsonWithCors({ error: "Invalid request payload." }, 400);
  }
}

export async function PATCH(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: CaseInquiry["status"];
    };
    if (!body.id || !body.status) {
      return jsonWithCors(
        { error: "id and status are required." },
        400
      );
    }
    if (!["new", "in_review", "closed"].includes(body.status)) {
      return jsonWithCors({ error: "Invalid status value." }, 400);
    }
    const updated = await updateCaseInquiryStatus(body.id, body.status);
    if (!updated) {
      return jsonWithCors({ error: "Case inquiry not found." }, 404);
    }
    return jsonWithCors({ ok: true, inquiry: updated });
  } catch {
    return jsonWithCors({ error: "Invalid request payload." }, 400);
  }
}
