import { NextResponse } from "next/server";

export const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-admin-api-key",
};

export function jsonWithCors(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: CORS_HEADERS });
}

export function optionsCors() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export function isAuthorizedAdmin(request: Request): boolean {
  const configuredKey = process.env.ADMIN_API_KEY;
  if (!configuredKey) return true;
  const headerKey = request.headers.get("x-admin-api-key");
  return headerKey === configuredKey;
}
