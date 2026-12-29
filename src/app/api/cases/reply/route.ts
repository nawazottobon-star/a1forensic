import { getCaseInquiryById, updateCaseInquiryStatus } from "@/lib/store";
import { sendCaseReplyEmail } from "@/lib/mailer";
import {
  isAuthorizedAdmin,
  jsonWithCors,
  optionsCors,
} from "@/lib/api-auth";

export function OPTIONS() {
  return optionsCors();
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return jsonWithCors({ error: "Unauthorized" }, 401);
  }
  try {
    const body = (await request.json()) as {
      id?: string;
      caseId?: string;
      subject?: string;
      message?: string;
      status?: "new" | "in_review" | "closed";
    };

    const targetId = body.id || body.caseId;
    if (!targetId || !body.message?.trim()) {
      return jsonWithCors(
        { error: "id (or caseId) and message are required." },
        400
      );
    }

    const inquiry = await getCaseInquiryById(targetId);
    if (!inquiry) {
      return jsonWithCors({ error: "Case inquiry not found." }, 404);
    }

    const subject =
      body.subject?.trim() || `Re: Case Inquiry (${inquiry.id}) — A1 Forensics`;

    const emailSent = await sendCaseReplyEmail(
      inquiry,
      subject,
      body.message.trim()
    );

    const nextStatus = body.status || "in_review";
    const updated = await updateCaseInquiryStatus(inquiry.id, nextStatus);

    return jsonWithCors({
      ok: true,
      emailSent,
      to: inquiry.email,
      inquiry: updated || inquiry,
    });
  } catch {
    return jsonWithCors({ error: "Unable to send reply." }, 500);
  }
}
