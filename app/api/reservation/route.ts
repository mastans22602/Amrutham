import { NextResponse } from "next/server";

/**
 * API-ready reservation endpoint stub.
 * Future: adapt to DISH reservation widget / n8n workflow.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    status: "accepted_stub",
    message:
      "Reservation API stub ready. Connect DISH widget / n8n in a later phase.",
  });
}
