import nodemailer from "nodemailer";
import type { CaseInquiry } from "./types";

export async function sendCaseInquiryEmail(
  inquiry: CaseInquiry
): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const from = process.env.SMTP_FROM || user;
  const to = process.env.CASE_INQUIRY_TO || "info@a1-forensics.in";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"A1 Forensics Intake" <${from}>`,
    to,
    replyTo: inquiry.email,
    subject: `[New Case Triage] ${inquiry.discipline} — ${inquiry.fullName}`,
    text: [
      `Case ID: ${inquiry.id}`,
      `Submitted: ${inquiry.createdAt}`,
      `Full Name: ${inquiry.fullName}`,
      `Law Firm / Organization: ${inquiry.organization || "N/A"}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Forensic Discipline: ${inquiry.discipline}`,
      "",
      "Case Summary & Exhibits:",
      inquiry.summary,
    ].join("\n"),
  });

  return true;
}
