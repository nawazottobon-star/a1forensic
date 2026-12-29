import { NextResponse } from "next/server";
import { getDataVersion } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const version = await getDataVersion();
  return NextResponse.json(
    { version },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
